
import { useGymSettings } from '@/hooks/useGymSettings';

const Footer = () => {
  const { settings, isLoading } = useGymSettings();

  if (isLoading) {
    return (
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold text-orange-500 mb-4">{settings.gymName}</h3>
            <p className="text-gray-300 dark:text-gray-200 leading-relaxed">
              {settings.homepage.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">About</a></li>
              <li><a href="#classes" className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">Classes</a></li>
              <li><a href="#contact" className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-white">Contact Info</h4>
            <div className="space-y-2 text-gray-300 dark:text-gray-200">
              <p>{settings.gymAddress}</p>
              <p>Phone: {settings.gymPhone}</p>
              <p>Email: {settings.gymEmail}</p>
            </div>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-white">Operating Hours</h4>
            <div className="space-y-2 text-gray-300 dark:text-gray-200">
              {Object.entries(settings.operatingHours).map(([day, hours]) => (
                <p key={day}>
                  {day}: {hours.isOpen ? `${hours.openTime} - ${hours.closeTime}` : 'Closed'}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a href={settings.homepage.footer.socialLinks.facebook} className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">Facebook</a>
              <a href={settings.homepage.footer.socialLinks.instagram} className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">Instagram</a>
              <a href={settings.homepage.footer.socialLinks.twitter} className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">Twitter</a>
              <a href={settings.homepage.footer.socialLinks.youtube} className="text-gray-300 dark:text-gray-200 hover:text-orange-500 transition-colors">YouTube</a>
            </div>
            <p className="text-gray-400 dark:text-gray-300">
              © 2024 {settings.gymName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
