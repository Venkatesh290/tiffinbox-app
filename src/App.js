import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, Star, Clock, Truck, Shield, Heart, Users, Award, MapPin, Phone, Mail } from 'lucide-react';

export default function TiffinBoxApp() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 6);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll-triggered animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set([...prev, entry.target.id]));
        }
      });
    };

    observerRef.current = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      if (observerRef.current) {
        observerRef.current.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Smooth scrolling for navigation links
  useEffect(() => {
    const handleNavClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const targetId = target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          const navHeight = 80; // Approximate nav height
          const targetPosition = targetElement.offsetTop - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleNavClick);
    return () => document.removeEventListener('click', handleNavClick);
  }, []);

  const fullMenu = {
    veg: [
      { name: 'Paneer Butter Masala Combo', price: '₹180', description: 'Rich paneer curry with rice, roti, dal, salad', rating: 4.9, image: '🧈' },
      { name: 'Mix Veg Thali', price: '₹140', description: 'Seasonal vegetables, dal, rice, roti, pickle', rating: 4.7, image: '🥗' },
      { name: 'Palak Paneer Special', price: '₹170', description: 'Spinach paneer, rice, dal, roti, raita', rating: 4.8, image: '🥬' },
      { name: 'Chole Bhature Combo', price: '₹160', description: 'Spicy chickpeas with fluffy bhature, pickle', rating: 4.9, image: '🫓' },
      { name: 'Rajma Chawal Combo', price: '₹150', description: 'Kidney beans curry with rice, salad, papad', rating: 4.8, image: '🍛' },
      { name: 'Dal Makhani Thali', price: '₹165', description: 'Creamy dal, jeera rice, roti, salad', rating: 4.7, image: '🍲' },
      { name: 'Veg Biryani Meal', price: '₹175', description: 'Aromatic veg biryani with raita, pickle', rating: 4.8, image: '🍚' },
      { name: 'Aloo Gobi Combo', price: '₹135', description: 'Potato cauliflower curry, roti, rice, dal', rating: 4.6, image: '🥔' }
    ],
    nonveg: [
      { name: 'Butter Chicken Combo', price: '₹220', description: 'Creamy butter chicken, rice, naan, salad', rating: 4.9, image: '🍗' },
      { name: 'Chicken Biryani Special', price: '₹240', description: 'Hyderabadi biryani with raita, salan', rating: 5.0, image: '🍛' },
      { name: 'Mutton Rogan Josh Meal', price: '₹280', description: 'Tender mutton curry, rice, naan, salad', rating: 4.8, image: '🍖' },
      { name: 'Chicken Tikka Masala', price: '₹230', description: 'Grilled chicken in masala, rice, roti', rating: 4.9, image: '🍢' },
      { name: 'Fish Curry Combo', price: '₹250', description: 'Coastal fish curry, rice, salad', rating: 4.7, image: '🐟' },
      { name: 'Egg Curry Meal', price: '₹190', description: 'Boiled eggs in curry, rice, roti, pickle', rating: 4.6, image: '🥚' },
      { name: 'Chicken Korma Thali', price: '₹235', description: 'Creamy chicken korma, rice, naan', rating: 4.8, image: '🍗' },
      { name: 'Prawn Masala Special', price: '₹290', description: 'Spicy prawn curry, rice, salad', rating: 4.9, image: '🦐' }
    ],
    south: [
      { name: 'Mini Idli Sambar', price: '₹120', description: '12 mini idlis with sambar, chutney', rating: 4.8, image: '⚪' },
      { name: 'Masala Dosa Combo', price: '₹140', description: 'Crispy dosa with potato filling, sambar', rating: 4.9, image: '🫓' },
      { name: 'Uttapam Special', price: '₹135', description: 'Thick pancake with veggies, chutney', rating: 4.7, image: '🥞' },
      { name: 'Pongal Combo', price: '₹130', description: 'Ven pongal with sambar, vada, chutney', rating: 4.6, image: '🍚' },
      { name: 'Curd Rice Meal', price: '₹110', description: 'Cool curd rice with pickle, papad', rating: 4.5, image: '🍚' },
      { name: 'Sambar Rice Bowl', price: '₹125', description: 'Flavorful sambar rice with papad', rating: 4.7, image: '🍲' },
      { name: 'Vada Sambar Combo', price: '₹115', description: 'Crispy vadas in sambar with chutney', rating: 4.8, image: '🍩' },
      { name: 'Lemon Rice Special', price: '₹105', description: 'Tangy lemon rice with pickle, papad', rating: 4.6, image: '🍋' }
    ],
    desserts: [
      { name: 'Gulab Jamun (4 pcs)', price: '₹60', description: 'Soft milk balls in sugar syrup', rating: 4.9, image: '🍡' },
      { name: 'Rasmalai (3 pcs)', price: '₹80', description: 'Cottage cheese in sweet cream', rating: 4.8, image: '🍮' },
      { name: 'Gajar Halwa Bowl', price: '₹70', description: 'Sweet carrot pudding with nuts', rating: 4.7, image: '🥕' },
      { name: 'Kheer Bowl', price: '₹65', description: 'Rice pudding with dry fruits', rating: 4.8, image: '🍚' },
      { name: 'Jalebi (6 pcs)', price: '₹55', description: 'Crispy sweet spirals', rating: 4.6, image: '🌀' },
      { name: 'Rasgulla (4 pcs)', price: '₹60', description: 'Spongy cheese balls in syrup', rating: 4.7, image: '⚪' },
      { name: 'Fruit Custard Bowl', price: '₹75', description: 'Mixed fruits in creamy custard', rating: 4.8, image: '🍓' },
      { name: 'Kulfi (2 pcs)', price: '₹50', description: 'Traditional Indian ice cream', rating: 4.9, image: '🍦' }
    ],
    drinks: [
      { name: 'Sweet Lassi', price: '₹40', description: 'Chilled yogurt drink', rating: 4.7, image: '🥛' },
      { name: 'Mango Lassi', price: '₹50', description: 'Mango flavored yogurt drink', rating: 4.9, image: '🥭' },
      { name: 'Masala Chaas', price: '₹35', description: 'Spiced buttermilk', rating: 4.6, image: '🥤' },
      { name: 'Fresh Lime Soda', price: '₹40', description: 'Sweet/Salt lime soda', rating: 4.8, image: '🍋' },
      { name: 'Cold Coffee', price: '₹60', description: 'Chilled coffee with ice cream', rating: 4.8, image: '☕' },
      { name: 'Fruit Juice', price: '₹55', description: 'Fresh seasonal fruit juice', rating: 4.7, image: '🍹' },
      { name: 'Masala Chai', price: '₹25', description: 'Traditional spiced tea', rating: 4.9, image: '☕' },
      { name: 'Jaljeera', price: '₹30', description: 'Spicy cumin drink', rating: 4.6, image: '🥤' }
    ]
  };

  const meals = [
    {
      name: 'Classic Thali',
      price: '₹120',
      description: 'Dal, Sabzi, Rice, Roti, Salad',
      image: '🍛',
      rating: 4.8
    },
    {
      name: 'Premium Combo',
      price: '₹180',
      description: 'Paneer, Dal, Rice, Roti, Sweet, Salad',
      image: '🍱',
      rating: 4.9
    },
    {
      name: 'South Special',
      price: '₹150',
      description: 'Sambar, Rice, Curd, Papad, Pickle',
      image: '🥘',
      rating: 4.7
    },
    {
      name: 'Diet Plan',
      price: '₹160',
      description: 'Low cal, High protein, Fresh salad',
      image: '🥗',
      rating: 4.6
    }
  ];

  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'On-Time Delivery',
      description: 'Fresh meals delivered hot at your doorstep'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Hygienic Kitchen',
      description: 'FSSAI certified with regular inspections'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Home-Style Cooking',
      description: 'Made with love, just like home'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Ingredients',
      description: 'Fresh vegetables and premium spices'
    }
  ];

  const chefs = [
    {
      name: 'Chef Ramesh Kumar',
      specialty: 'North Indian Cuisine',
      experience: '15 Years Experience',
      description: 'Master of traditional North Indian recipes with a modern twist',
      image: '👨‍🍳'
    },
    {
      name: 'Chef Priya Sharma',
      specialty: 'South Indian Delicacies',
      experience: '12 Years Experience',
      description: 'Expert in authentic South Indian flavors and healthy cooking',
      image: '👩‍🍳'
    },
    {
      name: 'Chef Arjun Patel',
      specialty: 'Continental & Fusion',
      experience: '10 Years Experience',
      description: 'Bringing international flavors to your tiffin box',
      image: '👨‍🍳'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Working Professional',
      location: 'Mumbai',
      text: 'TiffinBox has been a lifesaver! The food quality is exceptional and tastes just like home-cooked meals. Delivery is always on time!',
      rating: 5,
      avatar: '👩'
    },
    {
      name: 'Rahul Mehta',
      role: 'Student',
      location: 'Pune',
      text: 'Affordable, delicious, and always on time. Best tiffin service in the city! The variety keeps me excited for every meal.',
      rating: 5,
      avatar: '👨'
    },
    {
      name: 'Anjali Verma',
      role: 'Freelancer',
      location: 'Delhi',
      text: 'The variety and taste are amazing. Feels just like mom\'s cooking! I especially love their South Indian thalis.',
      rating: 5,
      avatar: '👩'
    },
    {
      name: 'Vikram Singh',
      role: 'IT Professional',
      location: 'Bangalore',
      text: 'Healthy, hygienic, and hassle-free! TiffinBox has made my life so much easier. The subscription plans are very flexible.',
      rating: 5,
      avatar: '👨'
    },
    {
      name: 'Neha Gupta',
      role: 'Entrepreneur',
      location: 'Hyderabad',
      text: 'Quality ingredients and perfect portions. I\'ve recommended TiffinBox to all my colleagues. Their customer service is outstanding!',
      rating: 5,
      avatar: '👩'
    },
    {
      name: 'Amit Kumar',
      role: 'Marketing Manager',
      location: 'Chennai',
      text: 'The best decision I made this year! Nutritious meals that save my time and keep me healthy. Absolutely worth every rupee!',
      rating: 5,
      avatar: '👨'
    }
  ];

  const plans = [
    { name: 'Monthly', meals: 30, price: '₹3,600', save: '₹600' },
    { name: 'Quarterly', meals: 90, price: '₹9,900', save: '₹2,700' },
    { name: 'Half-Yearly', meals: 180, price: '₹18,000', save: '₹7,200' }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 193, 7, 0.5); }
          50% { box-shadow: 0 0 40px rgba(255, 193, 7, 0.8); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        @keyframes wiggle {
          0%, 7% { transform: rotateZ(0); }
          15% { transform: rotateZ(-15deg); }
          20% { transform: rotateZ(10deg); }
          25% { transform: rotateZ(-10deg); }
          30% { transform: rotateZ(6deg); }
          35% { transform: rotateZ(-4deg); }
          40%, 100% { transform: rotateZ(0); }
        }

        @keyframes parallax {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50px); }
        }

        @keyframes shimmer {
          0% { background-position: -200px 0; }
          100% { background-position: calc(200px + 100%) 0; }
        }

        @keyframes heartbeat {
          0%, 50%, 100% { transform: scale(1); }
          25%, 75% { transform: scale(1.1); }
        }

        .fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .slide-in-left {
          animation: slideInLeft 0.6s ease-out forwards;
        }

        .slide-in-right {
          animation: slideInRight 0.6s ease-out forwards;
        }

        .scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .float-animation {
          animation: float 3s ease-in-out infinite;
        }

        .glow-effect {
          animation: glow 2s ease-in-out infinite;
        }

        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
        }

        .bounce-animation {
          animation: bounce 1s ease-in-out;
        }

        .wiggle-animation {
          animation: wiggle 1s ease-in-out;
        }

        .parallax-bg {
          animation: parallax 20s ease-in-out infinite;
        }

        .shimmer-effect {
          background: linear-gradient(90deg, transparent, rgba(255, 193, 7, 0.1), transparent);
          background-size: 200px 100%;
          animation: shimmer 2s infinite;
        }

        .heartbeat-animation {
          animation: heartbeat 1.5s ease-in-out infinite;
        }

        .emoji-hover:hover {
          animation: wiggle 0.6s ease-in-out;
        }

        .symbol-pulse:hover {
          animation: pulse 0.6s ease-in-out;
        }

        .icon-bounce:hover {
          animation: bounce 0.6s ease-in-out;
        }

        .meal-card {
          transition: all 0.3s ease;
          background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        }

        .meal-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(255, 193, 7, 0.3);
          background: linear-gradient(145deg, #2d2d2d, #1a1a1a);
        }

        .feature-card {
          transition: all 0.3s ease;
          background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        }

        .feature-card:hover {
          transform: scale(1.05);
          background: linear-gradient(145deg, #ffc107, #ff9800);
          color: black;
        }

        .feature-card:hover .feature-icon {
          transform: rotate(360deg);
          transition: transform 0.6s ease;
        }

        .feature-icon {
          transition: transform 0.3s ease;
        }

        .btn-primary {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .btn-primary:hover::before {
          width: 300px;
          height: 300px;
        }

        .btn-primary:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(255, 193, 7, 0.4);
        }

        .plan-card {
          transition: all 0.3s ease;
          background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        }

        .plan-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 50px rgba(255, 193, 7, 0.3);
        }

        .chef-card {
          transition: all 0.4s ease;
          background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        }

        .chef-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 25px 50px rgba(255, 193, 7, 0.4);
        }

        .chef-card:hover .chef-emoji {
          transform: scale(1.2) rotate(10deg);
        }

        .chef-emoji {
          transition: transform 0.4s ease;
          font-size: 5rem;
        }

        .testimonial-card {
          transition: all 0.5s ease;
          background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        }

        .nav-link {
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #ffc107;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .hero-emoji {
          font-size: 8rem;
          filter: drop-shadow(0 10px 30px rgba(255, 193, 7, 0.5));
        }

        @media (max-width: 768px) {
          .hero-emoji {
            font-size: 5rem;
          }
          .chef-emoji {
            font-size: 3.5rem;
          }
        }

        @media (max-width: 1024px) {
          .hero-emoji {
            font-size: 6rem;
          }
          .chef-emoji {
            font-size: 4rem;
          }
          .meal-card {
            padding: 1rem;
          }
          .feature-card {
            padding: 1.5rem;
          }
        }

        @media (max-width: 640px) {
          .hero-emoji {
            font-size: 4rem;
          }
          .chef-emoji {
            font-size: 2.5rem;
          }
          .meal-card {
            padding: 0.75rem;
          }
          .feature-card {
            padding: 1rem;
          }
          .btn-primary {
            padding: 0.5rem 1rem;
            font-size: 0.875rem;
          }
        }

        @media (max-width: 480px) {
          .hero-emoji {
            font-size: 3rem;
          }
          .chef-emoji {
            font-size: 2rem;
          }
          .meal-card {
            padding: 0.5rem;
          }
          .feature-card {
            padding: 0.75rem;
          }
        }

        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
        .delay-5 { animation-delay: 0.5s; }
        .delay-6 { animation-delay: 0.6s; }

        .map-container {
          position: relative;
          width: 100%;
          height: 450px;
          border-radius: 1rem;
          overflow: hidden;
          background: #2d2d2d;
        }

        .community-card {
          transition: all 0.3s ease;
          background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        }

        .community-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(255, 193, 7, 0.3);
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-yellow-500/10' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center space-x-2 fade-in">
              <span className="text-3xl md:text-4xl emoji-hover">🍱</span>
              <span className="text-xl md:text-2xl font-bold text-yellow-400">
                TiffinBox
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'Menu', 'Chefs', 'Reviews', 'Plans', 'Location', 'Community'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-link text-gray-300 hover:text-yellow-400 font-medium"
                >
                  {item}
                </a>
              ))}
            </div>

            <button className="hidden md:block btn-primary bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-2.5 rounded-full font-semibold">
              Order Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300 hover:text-yellow-400 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800 scale-in">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'Menu', 'Chefs', 'Reviews', 'Plans', 'Location', 'Community'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 text-gray-300 hover:text-yellow-400 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-3 rounded-full font-semibold mt-2">
                Order Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 md:pt-32 pb-16 md:pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight fade-in-up">
                Homestyle <span className="text-yellow-400">
                  Delicious Meals
                </span> Delivered Daily
              </h1>
              <p className="text-lg md:text-xl text-gray-400 fade-in-up delay-1">
                Fresh, hygienic, and nutritious tiffin service at your doorstep. Experience the taste of home-cooked food without the hassle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 fade-in-up delay-2">
                <button className="btn-primary bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center">
                  Start Your Subscription
                  <ChevronRight className="ml-2 w-5 h-5" />
                </button>
                <button className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 hover:text-black transition-all">
                  View Menu
                </button>
              </div>
              <div className="flex items-center space-x-6 md:space-x-8 pt-4 fade-in-up delay-3">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400">10K+</div>
                  <div className="text-sm text-gray-400">Happy Customers</div>
                </div>
                <div className="h-12 w-px bg-gray-700"></div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400">4.8★</div>
                  <div className="text-sm text-gray-400">Average Rating</div>
                </div>
                <div className="h-12 w-px bg-gray-700"></div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400">50+</div>
                  <div className="text-sm text-gray-400">Menu Items</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center fade-in-up delay-4">
              <div className="hero-emoji float-animation emoji-hover">
                🍛
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meals Section */}
      <section id="menu" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              Our Popular Meals
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Carefully curated meal plans to suit your taste and nutrition needs
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {meals.map((meal, index) => (
              <div
                key={index}
                className={`meal-card rounded-2xl p-6 shadow-lg fade-in-up delay-${index + 1}`}
              >
                <div className="text-6xl mb-4 text-center emoji-hover">{meal.image}</div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">{meal.name}</h3>
                <p className="text-gray-400 mb-4 text-sm">{meal.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-yellow-400">{meal.price}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-300">{meal.rating}</span>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chefs Section */}
      <section id="chefs" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              Meet Our Expert Chefs
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Passionate culinary experts bringing you authentic flavors
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            {chefs.map((chef, index) => (
              <div
                key={index}
                className={`chef-card rounded-2xl p-8 text-center fade-in-up delay-${index + 1}`}
              >
                <div className="chef-emoji mb-6 emoji-hover">
                  {chef.image}
                </div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">{chef.name}</h3>
                <div className="text-gray-300 font-semibold mb-2">{chef.specialty}</div>
                <div className="text-yellow-500 text-sm font-medium mb-4">{chef.experience}</div>
                <p className="text-gray-400 leading-relaxed">{chef.description}</p>
                <div className="mt-6 flex justify-center space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              Why Choose TiffinBox?
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Quality, hygiene, and taste - all in one package
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`feature-card rounded-2xl p-8 shadow-lg text-center fade-in-up delay-${index + 1}`}
              >
                <div className="feature-icon inline-block text-yellow-400 mb-4 icon-bounce">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              What Our Customers Say
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Join thousands of satisfied customers across India
            </p>
          </div>
          
          {/* Auto-rotating Testimonial */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`testimonial-card rounded-2xl p-8 md:p-12 shadow-xl ${
                    index === activeTestimonial ? 'block' : 'hidden'
                  }`}
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-gray-300 mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <div className="text-5xl mr-4 emoji-hover">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-yellow-400 text-lg">{testimonial.name}</div>
                      <div className="text-gray-400">{testimonial.role}</div>
                      <div className="text-gray-500 text-sm">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex justify-center mt-6 space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === activeTestimonial
                        ? 'bg-yellow-400 w-8'
                        : 'bg-gray-600 hover:bg-yellow-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* All Reviews Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card rounded-xl p-6 shadow-lg fade-in-up delay-${(index % 3) + 1}`}
              >
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 text-sm italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="text-3xl mr-3 emoji-hover">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-yellow-400">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                    <div className="text-gray-500 text-xs">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section id="plans" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              Subscription Plans
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Choose a plan that fits your lifestyle and save more
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`plan-card rounded-2xl p-8 shadow-lg ${
                  index === 1 ? 'ring-4 ring-yellow-400 relative' : ''
                } fade-in-up delay-${index + 1}`}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-2 rounded-full text-sm font-bold">
                    POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-yellow-400 mb-4">{plan.price}</div>
                <div className="text-gray-400 mb-2">{plan.meals} meals</div>
                <div className="text-green-400 font-semibold mb-6">Save {plan.save}</div>
                <ul className="space-y-3 mb-8">
                  {['Free Delivery', 'Flexible Menu', 'Pause Anytime', 'No Hidden Charges'].map((item) => (
                    <li key={item} className="flex items-center text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center mr-3 text-xs">✓</div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  index === 1
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:shadow-lg'
                    : 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                }`}>
                  Subscribe Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              Find Us
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Visit our kitchen or reach out to us
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Information */}
            <div className="space-y-6 fade-in-up delay-2">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-yellow-400 mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-400 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Our Kitchen</h4>
                      <p className="text-gray-400">123 Food Street, Sector 21<br/>Mumbai, Maharashtra 400001<br/>India</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-400 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Phone Numbers</h4>
                      <p className="text-gray-400">+91 98765 43210<br/>+91 98765 43211</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-400 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Email</h4>
                      <p className="text-gray-400">info@tiffinbox.com<br/>support@tiffinbox.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-400 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Working Hours</h4>
                      <p className="text-gray-400">Monday - Saturday: 7:00 AM - 10:00 PM<br/>Sunday: 8:00 AM - 9:00 PM</p>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Get Directions
                </button>
              </div>
            </div>

            {/* Map */}
            <div className="fade-in-up delay-3">
              <div className="map-container border-4 border-yellow-400/20 shadow-2xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709659!3d19.082502004115084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1635789012345!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="TiffinBox Location"
                ></iframe>
              </div>
              <div className="mt-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-center">
                <p className="text-gray-300 mb-4">We deliver across Mumbai and surrounding areas</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Andheri', 'Bandra', 'Borivali', 'Dadar', 'Malad', 'Powai'].map((area) => (
                    <span key={area} className="bg-yellow-400/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Community Section */}
      <section id="community" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 fade-in-up">
              Join Our Community
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto fade-in-up delay-1">
              Become part of our growing family and enjoy exclusive benefits
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Community Benefits */}
            <div className="space-y-6 fade-in-up delay-2">
              <div className="community-card rounded-2xl p-8 shadow-xl">
                <div className="text-5xl mb-4 emoji-hover">🎉</div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-3">Exclusive Offers</h3>
                <p className="text-gray-400">Get early access to new menu items, special discounts, and seasonal promotions available only for community members.</p>
              </div>

              <div className="community-card rounded-2xl p-8 shadow-xl">
                <div className="text-5xl mb-4 emoji-hover">👥</div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-3">Connect & Share</h3>
                <p className="text-gray-400">Share your meal experiences, recipes, and connect with food lovers like you through our exclusive community platform.</p>
              </div>

              <div className="community-card rounded-2xl p-8 shadow-xl">
                <div className="text-5xl mb-4 emoji-hover">🎁</div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-3">Rewards Program</h3>
                <p className="text-gray-400">Earn points with every order and redeem them for free meals, discounts, and exclusive merchandise.</p>
              </div>
            </div>

            {/* Sign Up Form */}
            <div className="fade-in-up delay-3">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-10 shadow-xl">
                <h3 className="text-2xl font-bold text-yellow-400 mb-6">Sign Up Today</h3>
                
                <form className="space-y-5">
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Preferred Cuisine</label>
                    <select className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors">
                      <option value="">Select your preference</option>
                      <option value="north">North Indian</option>
                      <option value="south">South Indian</option>
                      <option value="continental">Continental</option>
                      <option value="all">All Cuisines</option>
                    </select>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1 w-4 h-4 accent-yellow-400"
                    />
                    <label htmlFor="terms" className="text-gray-400 text-sm">
                      I agree to receive updates, offers, and newsletters from TiffinBox
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
                  >
                    Join Community Now
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-700">
                  <p className="text-center text-gray-400 mb-4">Connect with us on social media</p>
                  <div className="flex justify-center space-x-4">
                    {['📘', '📸', '🐦', '💼'].map((emoji, index) => (
                    <button
                        key={index}
                        className="w-12 h-12 rounded-full bg-black/50 hover:bg-yellow-400 hover:scale-110 transition-all flex items-center justify-center text-2xl emoji-hover"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 fade-in-up delay-4">
            {[
              { number: '10,000+', label: 'Community Members' },
              { number: '500+', label: 'Daily Active Users' },
              { number: '50,000+', label: 'Meals Served Monthly' },
              { number: '4.8/5', label: 'Average Rating' }
            ].map((stat, index) => (
              <div
                key={index}
                className="community-card rounded-xl p-6 text-center shadow-lg"
              >
                <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-r from-yellow-400 to-yellow-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6 fade-in-up">
            Ready to Start Your Healthy Journey?
          </h2>
          <p className="text-xl text-black/80 mb-8 fade-in-up delay-1">
            Subscribe today and get your first week at 20% off!
          </p>
          <button className="bg-black text-yellow-400 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-900 transition-all fade-in-up delay-2 inline-flex items-center">
            Get Started Now
            <ChevronRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="fade-in-up">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl emoji-hover">🍱</span>
                <span className="text-xl font-bold text-yellow-400">TiffinBox</span>
              </div>
              <p className="text-gray-400">
                Bringing home-style meals to your doorstep every day.
              </p>
            </div>
            <div className="fade-in-up delay-1">
              <h4 className="font-bold text-yellow-400 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-yellow-400 transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-yellow-400 transition-colors">Menu</a></li>
                <li><a href="#chefs" className="hover:text-yellow-400 transition-colors">Chefs</a></li>
                <li><a href="#plans" className="hover:text-yellow-400 transition-colors">Plans</a></li>
              </ul>
            </div>
            <div className="fade-in-up delay-2">
              <h4 className="font-bold text-yellow-400 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">FAQ</a></li>
                <li><a href="#location" className="hover:text-yellow-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms</a></li>
              </ul>
            </div>
            <div className="fade-in-up delay-3">
              <h4 className="font-bold text-yellow-400 mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 fade-in-up delay-4">
            <p>© 2025 TiffinBox. All rights reserved. Made with <span className="emoji-hover">❤️</span> in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}