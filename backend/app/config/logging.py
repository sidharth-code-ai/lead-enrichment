"""
Logging configuration for the Lead Generation application
"""
import logging
import logging.config
import os
from datetime import datetime

def setup_logging():
    """Setup application logging configuration"""
    
    # Create logs directory if it doesn't exist
    os.makedirs("logs", exist_ok=True)
    
    # Get current date for log file naming
    current_date = datetime.now().strftime("%Y-%m-%d")
    
    LOGGING_CONFIG = {
        'version': 1,
        'disable_existing_loggers': False,
        'formatters': {
            'detailed': {
                'format': '%(asctime)s - %(name)s - %(levelname)s - %(module)s - %(funcName)s - Line %(lineno)d - %(message)s',
                'datefmt': '%Y-%m-%d %H:%M:%S'
            },
            'simple': {
                'format': '%(asctime)s - %(levelname)s - %(message)s',
                'datefmt': '%Y-%m-%d %H:%M:%S'
            },
        },
        'handlers': {
            'console': {
                'level': 'INFO',
                'class': 'logging.StreamHandler',
                'formatter': 'simple',
            },
            'file_detailed': {
                'level': 'DEBUG',
                'class': 'logging.handlers.RotatingFileHandler',
                'filename': f'logs/leadgen_detailed_{current_date}.log',
                'maxBytes': 10485760,  # 10MB
                'backupCount': 5,
                'formatter': 'detailed',
            },
            'file_error': {
                'level': 'ERROR',
                'class': 'logging.handlers.RotatingFileHandler',
                'filename': f'logs/leadgen_errors_{current_date}.log',
                'maxBytes': 10485760,  # 10MB
                'backupCount': 5,
                'formatter': 'detailed',
            },
        },
        'loggers': {
            '': {  # root logger
                'level': 'INFO',
                'handlers': ['console', 'file_detailed', 'file_error'],
            },
            'app': {
                'level': 'DEBUG',
                'handlers': ['console', 'file_detailed', 'file_error'],
                'propagate': False,
            },
            'app.modules.yellowpages_scraper': {
                'level': 'INFO',
                'handlers': ['console', 'file_detailed'],
                'propagate': False,
            },
            'app.modules.website_enrichment': {
                'level': 'INFO',
                'handlers': ['console', 'file_detailed'],
                'propagate': False,
            },
            'app.modules.csv_exporter': {
                'level': 'INFO',
                'handlers': ['console', 'file_detailed'],
                'propagate': False,
            },
        }
    }
    
    logging.config.dictConfig(LOGGING_CONFIG)
    
    # Log startup message
    logger = logging.getLogger('app')
    logger.info("Lead Generation application logging initialized")
    logger.info(f"Log files will be created in: logs/")
    
    return logger