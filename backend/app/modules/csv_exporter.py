"""
CSV exporter module for generating lead CSV files
"""
import logging
import os
import pandas as pd
from typing import List
from datetime import datetime

from app.models.schemas import BusinessLead

logger = logging.getLogger(__name__)

class CSVExporter:
    """Handles exporting business leads to CSV format"""
    
    def __init__(self, output_dir: str = "output"):
        self.output_dir = output_dir
        # Ensure output directory exists
        os.makedirs(output_dir, exist_ok=True)
    
    async def export_leads(self, leads: List[BusinessLead], filename: str) -> str:
        """
        Export business leads to CSV file
        
        Args:
            leads: List of BusinessLead objects
            filename: Name for the output CSV file
            
        Returns:
            Path to the exported CSV file
        """
        try:
            if not leads:
                logger.warning("No leads to export")
                return ""
            
            # Convert leads to dictionaries
            leads_data = []
            for lead in leads:
                lead_dict = {
                    'Company Name': lead.company_name,
                    'Website': lead.website,
                    'Phone (YellowPages)': lead.phone_yellowpages,
                    'Email': lead.email,
                    'Phone (Website)': lead.phone_website,
                    'Instagram': lead.instagram,
                    'Facebook': lead.facebook,
                    'LinkedIn': lead.linkedin,
                    'Founder': lead.founder,
                    'Address': lead.address
                }
                leads_data.append(lead_dict)
            
            # Create DataFrame
            df = pd.DataFrame(leads_data)
            
            # Ensure filename has .csv extension
            if not filename.endswith('.csv'):
                filename += '.csv'
            
            # Full file path
            file_path = os.path.join(self.output_dir, filename)
            
            # Export to CSV
            df.to_csv(file_path, index=False, encoding='utf-8')
            
            logger.info(f"Successfully exported {len(leads)} leads to {file_path}")
            
            # Log some statistics
            stats = self.generate_stats(leads)
            logger.info(f"Export statistics: {stats}")
            
            return file_path
            
        except Exception as e:
            logger.error(f"Error exporting leads to CSV: {str(e)}")
            raise
    
    def generate_stats(self, leads: List[BusinessLead]) -> dict:
        """Generate statistics about the exported leads"""
        if not leads:
            return {}
        
        stats = {
            'total_leads': len(leads),
            'has_website': sum(1 for lead in leads if lead.website),
            'has_email': sum(1 for lead in leads if lead.email),
            'has_phone_yp': sum(1 for lead in leads if lead.phone_yellowpages),
            'has_phone_web': sum(1 for lead in leads if lead.phone_website),
            'has_instagram': sum(1 for lead in leads if lead.instagram),
            'has_facebook': sum(1 for lead in leads if lead.facebook),
            'has_linkedin': sum(1 for lead in leads if lead.linkedin),
            'has_founder': sum(1 for lead in leads if lead.founder),
            'has_address': sum(1 for lead in leads if lead.address)
        }
        
        # Calculate percentages
        total = stats['total_leads']
        # Create a copy of keys to avoid "dictionary changed size during iteration" error
        stat_keys = list(stats.keys())
        for key in stat_keys:
            if key != 'total_leads':
                percentage = round((stats[key] / total) * 100, 1)
                stats[f'{key}_percentage'] = f"{percentage}%"
        
        return stats
    
    def create_summary_report(self, leads: List[BusinessLead], filename: str) -> str:
        """Create a summary report of the lead generation process"""
        if not leads:
            return ""
        
        stats = self.generate_stats(leads)
        
        # Create summary filename
        summary_filename = filename.replace('.csv', '_summary.txt')
        summary_path = os.path.join(self.output_dir, summary_filename)
        
        # Generate report content
        report_lines = [
            "LEAD GENERATION SUMMARY REPORT",
            "=" * 50,
            f"Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
            "",
            "STATISTICS:",
            f"Total Leads Generated: {stats['total_leads']}",
            "",
            "DATA COMPLETENESS:",
            f"• Websites: {stats['has_website']} ({stats.get('has_website_percentage', '0%')})",
            f"• Emails: {stats['has_email']} ({stats.get('has_email_percentage', '0%')})",
            f"• YellowPages Phones: {stats['has_phone_yp']} ({stats.get('has_phone_yp_percentage', '0%')})",
            f"• Website Phones: {stats['has_phone_web']} ({stats.get('has_phone_web_percentage', '0%')})",
            f"• Instagram: {stats['has_instagram']} ({stats.get('has_instagram_percentage', '0%')})",
            f"• Facebook: {stats['has_facebook']} ({stats.get('has_facebook_percentage', '0%')})",
            f"• LinkedIn: {stats['has_linkedin']} ({stats.get('has_linkedin_percentage', '0%')})",
            f"• Founder Info: {stats['has_founder']} ({stats.get('has_founder_percentage', '0%')})",
            f"• Addresses: {stats['has_address']} ({stats.get('has_address_percentage', '0%')})",
            "",
            "SAMPLE DATA:",
        ]
        
        # Add sample of first few leads
        for i, lead in enumerate(leads[:3], 1):
            report_lines.extend([
                f"Sample Lead {i}:",
                f"  Company: {lead.company_name}",
                f"  Website: {lead.website or 'N/A'}",
                f"  Email: {lead.email or 'N/A'}",
                f"  Phone: {lead.phone_yellowpages or 'N/A'}",
                ""
            ])
        
        report_lines.extend([
            "=" * 50,
            f"Full data exported to: {filename}",
            "Report generated by AI Lead Generation Tool"
        ])
        
        # Write report to file
        try:
            with open(summary_path, 'w', encoding='utf-8') as f:
                f.write('\n'.join(report_lines))
            
            logger.info(f"Summary report created: {summary_path}")
            return summary_path
            
        except Exception as e:
            logger.error(f"Error creating summary report: {str(e)}")
            return ""
    
    def list_output_files(self) -> List[str]:
        """List all files in the output directory"""
        try:
            if not os.path.exists(self.output_dir):
                return []
            
            files = []
            for filename in os.listdir(self.output_dir):
                if filename.endswith('.csv'):
                    file_path = os.path.join(self.output_dir, filename)
                    file_stats = os.stat(file_path)
                    files.append({
                        'filename': filename,
                        'size': file_stats.st_size,
                        'created': datetime.fromtimestamp(file_stats.st_ctime).strftime('%Y-%m-%d %H:%M:%S')
                    })
            
            # Sort by creation time (newest first)
            files.sort(key=lambda x: x['created'], reverse=True)
            return files
            
        except Exception as e:
            logger.error(f"Error listing output files: {str(e)}")
            return []
    
    def cleanup_old_files(self, keep_count: int = 10):
        """Clean up old CSV files, keeping only the most recent ones"""
        try:
            files = self.list_output_files()
            
            if len(files) <= keep_count:
                return
            
            # Remove oldest files
            files_to_remove = files[keep_count:]
            
            for file_info in files_to_remove:
                file_path = os.path.join(self.output_dir, file_info['filename'])
                try:
                    os.remove(file_path)
                    logger.info(f"Removed old file: {file_info['filename']}")
                except Exception as e:
                    logger.error(f"Error removing file {file_info['filename']}: {str(e)}")
            
            logger.info(f"Cleanup completed. Removed {len(files_to_remove)} old files.")
            
        except Exception as e:
            logger.error(f"Error during cleanup: {str(e)}")

# Example usage
if __name__ == "__main__":
    import asyncio
    
    async def test():
        # Create test leads
        test_leads = [
            BusinessLead(
                company_name="Test Company 1",
                website="https://test1.com",
                phone_yellowpages="123-456-7890",
                email="info@test1.com"
            ),
            BusinessLead(
                company_name="Test Company 2",
                website="https://test2.com",
                phone_yellowpages="098-765-4321",
                email="contact@test2.com"
            )
        ]
        
        exporter = CSVExporter()
        csv_path = await exporter.export_leads(test_leads, "test_export.csv")
        print(f"Test export created: {csv_path}")
        
        # Create summary report
        summary_path = exporter.create_summary_report(test_leads, "test_export.csv")
        print(f"Summary report created: {summary_path}")
    
    # asyncio.run(test())