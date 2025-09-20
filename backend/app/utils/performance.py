"""
Performance optimization and rate limiting utilities
"""
import asyncio
import time
import logging
from typing import Dict, List, Optional
from collections import defaultdict, deque
from datetime import datetime, timedelta

logger = logging.getLogger(__name__)

class RateLimiter:
    """Token bucket rate limiter for controlling request rates"""
    
    def __init__(self, max_requests: int = 100, time_window: int = 60):
        """
        Initialize rate limiter
        
        Args:
            max_requests: Maximum requests allowed in time window
            time_window: Time window in seconds
        """
        self.max_requests = max_requests
        self.time_window = time_window
        self.requests = defaultdict(deque)
        
    async def is_allowed(self, key: str) -> bool:
        """
        Check if request is allowed for given key
        
        Args:
            key: Identifier for rate limiting (e.g., IP address)
            
        Returns:
            True if request is allowed, False otherwise
        """
        now = time.time()
        request_times = self.requests[key]
        
        # Remove old requests outside the time window
        while request_times and request_times[0] <= now - self.time_window:
            request_times.popleft()
        
        # Check if we're within the limit
        if len(request_times) >= self.max_requests:
            return False
        
        # Add current request
        request_times.append(now)
        return True
    
    def get_remaining_requests(self, key: str) -> int:
        """Get remaining requests for a key"""
        now = time.time()
        request_times = self.requests[key]
        
        # Clean old requests
        while request_times and request_times[0] <= now - self.time_window:
            request_times.popleft()
        
        return max(0, self.max_requests - len(request_times))

class BatchProcessor:
    """Process items in batches with concurrency control"""
    
    def __init__(self, batch_size: int = 10, max_concurrent: int = 3):
        """
        Initialize batch processor
        
        Args:
            batch_size: Number of items per batch
            max_concurrent: Maximum concurrent batches
        """
        self.batch_size = batch_size
        self.max_concurrent = max_concurrent
        self.semaphore = asyncio.Semaphore(max_concurrent)
    
    async def process_items(self, items: List, process_func, *args, **kwargs):
        """
        Process items in batches with concurrency control
        
        Args:
            items: List of items to process
            process_func: Async function to process each item
            *args, **kwargs: Additional arguments for process_func
            
        Returns:
            List of processed results
        """
        results = []
        
        # Create batches
        batches = [
            items[i:i + self.batch_size] 
            for i in range(0, len(items), self.batch_size)
        ]
        
        logger.info(f"Processing {len(items)} items in {len(batches)} batches")
        
        # Process batches concurrently
        tasks = []
        for i, batch in enumerate(batches):
            task = asyncio.create_task(
                self._process_batch(batch, process_func, i + 1, len(batches), *args, **kwargs)
            )
            tasks.append(task)
        
        # Gather results
        batch_results = await asyncio.gather(*tasks, return_exceptions=True)
        
        for batch_result in batch_results:
            if isinstance(batch_result, Exception):
                logger.error(f"Batch processing failed: {str(batch_result)}")
                continue
            results.extend(batch_result)
        
        logger.info(f"Batch processing completed. Processed {len(results)}/{len(items)} items")
        return results
    
    async def _process_batch(self, batch: List, process_func, batch_num: int, total_batches: int, *args, **kwargs):
        """Process a single batch"""
        async with self.semaphore:
            logger.info(f"Processing batch {batch_num}/{total_batches} ({len(batch)} items)")
            
            results = []
            for item in batch:
                try:
                    result = await process_func(item, *args, **kwargs)
                    results.append(result)
                    
                    # Add small delay between items to be respectful
                    await asyncio.sleep(0.1)
                    
                except Exception as e:
                    logger.error(f"Error processing item in batch {batch_num}: {str(e)}")
                    # Continue with other items in batch
                    continue
            
            logger.info(f"Batch {batch_num}/{total_batches} completed ({len(results)} successful)")
            return results

class ConnectionPool:
    """Simple connection pool for HTTP sessions"""
    
    def __init__(self, max_connections: int = 10, max_keepalive: int = 5):
        """
        Initialize connection pool
        
        Args:
            max_connections: Maximum number of connections
            max_keepalive: Maximum keepalive connections
        """
        self.max_connections = max_connections
        self.max_keepalive = max_keepalive
        self._sessions = []
        self._lock = asyncio.Lock()
    
    async def get_session(self):
        """Get an HTTP session from the pool"""
        import aiohttp
        
        async with self._lock:
            if self._sessions:
                return self._sessions.pop()
            
            # Create new session with optimized settings
            connector = aiohttp.TCPConnector(
                limit=self.max_connections,
                limit_per_host=self.max_keepalive,
                ttl_dns_cache=300,
                use_dns_cache=True,
            )
            
            timeout = aiohttp.ClientTimeout(total=30, connect=10)
            
            session = aiohttp.ClientSession(
                connector=connector,
                timeout=timeout,
                headers={
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                }
            )
            
            return session
    
    async def return_session(self, session):
        """Return a session to the pool"""
        async with self._lock:
            if len(self._sessions) < self.max_keepalive:
                self._sessions.append(session)
            else:
                await session.close()
    
    async def close_all(self):
        """Close all sessions in the pool"""
        async with self._lock:
            for session in self._sessions:
                await session.close()
            self._sessions.clear()

class PerformanceMonitor:
    """Monitor application performance metrics"""
    
    def __init__(self):
        self.metrics = defaultdict(list)
        self.start_times = {}
    
    def start_operation(self, operation_name: str, operation_id: str = None):
        """Start timing an operation"""
        key = f"{operation_name}:{operation_id}" if operation_id else operation_name
        self.start_times[key] = time.time()
    
    def end_operation(self, operation_name: str, operation_id: str = None):
        """End timing an operation and record the duration"""
        key = f"{operation_name}:{operation_id}" if operation_id else operation_name
        
        if key in self.start_times:
            duration = time.time() - self.start_times[key]
            self.metrics[operation_name].append(duration)
            del self.start_times[key]
            
            logger.debug(f"Operation '{operation_name}' completed in {duration:.2f} seconds")
            return duration
        
        return None
    
    def get_stats(self, operation_name: str) -> Dict:
        """Get statistics for an operation"""
        durations = self.metrics[operation_name]
        
        if not durations:
            return {}
        
        return {
            'count': len(durations),
            'total_time': sum(durations),
            'avg_time': sum(durations) / len(durations),
            'min_time': min(durations),
            'max_time': max(durations),
        }
    
    def log_stats(self):
        """Log performance statistics"""
        logger.info("Performance Statistics:")
        for operation, stats in self.get_all_stats().items():
            logger.info(f"  {operation}: {stats}")
    
    def get_all_stats(self) -> Dict:
        """Get statistics for all operations"""
        return {op: self.get_stats(op) for op in self.metrics.keys()}

# Global instances
rate_limiter = RateLimiter(max_requests=10, time_window=60)  # 10 requests per minute
batch_processor = BatchProcessor(batch_size=5, max_concurrent=3)
connection_pool = ConnectionPool(max_connections=20, max_keepalive=10)
performance_monitor = PerformanceMonitor()