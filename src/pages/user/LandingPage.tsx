import { Link } from 'react-router-dom';
import { Star, Users, Film, ShieldCheck, TrendingUp, Heart, CheckCircle } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-12 lg:gap-8">
              <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-6">
                  <h1 className="text-4xl font-extrabold text-primary-700 tracking-tight sm:text-5xl lg:text-6xl">
                    TheraSync
                  </h1>
                </div>
                <p className="mt-3 text-xl text-gray-600 sm:mt-5 sm:text-2xl lg:text-xl xl:text-2xl">
                  Different, not less. Gentle insights into your child's unique world.
                </p>
                <p className="mt-4 text-base text-gray-500 sm:mt-5 sm:text-lg">
                  TheraSync offers a supportive, AI-powered screening platform that helps parents understand their child's developmental patterns through engaging, child-friendly activities.
                </p>
                
                {/* Stats Section */}
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-2xl font-bold text-primary-600">94.2%</div>
                    <div className="text-sm text-gray-500">Accuracy Rate</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-2xl font-bold text-secondary-600">15,000+</div>
                    <div className="text-sm text-gray-500">Families Helped</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-2xl font-bold text-accent-600">4.8★</div>
                    <div className="text-sm text-gray-500">Parent Rating</div>
                  </div>
                </div>
                
                <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                  <Link to="/register" className="btn btn-primary text-lg px-8 py-4">
                    Start Your Child's Screening
                  </Link>
                  <p className="mt-3 text-sm text-gray-500">
                    Free screening • Takes 15-20 minutes • Immediate results
                  </p>
                </div>
              </div>
              <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
                  <img
                    className="w-full rounded-lg"
                    src="https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="Child playing with toys"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-800 sm:text-4xl">
                How TheraSync Works
              </h2>
              <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                Our comprehensive screening process combines AI technology with clinical expertise
              </p>
            </div>

            <div className="mt-12">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mx-auto mb-4">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-800">Setup Environment</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Simple guidance to create the perfect screening environment at home
                  </p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mx-auto mb-4">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-800">AI Observation</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Child-friendly activities while our AI analyzes facial expressions, eye tracking, and behavior
                  </p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mx-auto mb-4">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-800">Parent Questionnaire</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Complete the validated ISAA questionnaire about your child's development
                  </p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mx-auto mb-4">
                    <span className="text-2xl font-bold">4</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-800">Personalized Results</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Receive detailed insights and personalized therapy recommendations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-gradient-to-b from-white to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-800 sm:text-4xl">
                Why Choose TheraSync?
              </h2>
              <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                Our approach celebrates neurodiversity while providing actionable insights
              </p>
            </div>

            <div className="mt-12">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                <div className="pt-6">
                  <div className="card h-full">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary-500">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-800">Clinically Validated</h3>
                    <p className="mt-2 text-base text-gray-500">
                      Our AI models are trained on clinical data and validated against gold standard assessments with 94.2% accuracy.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <div className="card h-full">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary-500">
                      <Film className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-800">Child-Friendly Process</h3>
                    <p className="mt-2 text-base text-gray-500">
                      Engaging videos and activities that children naturally enjoy, making the screening stress-free and fun.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <div className="card h-full">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary-500">
                      <Heart className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-800">Strengths-Based Approach</h3>
                    <p className="mt-2 text-base text-gray-500">
                      We focus on your child's unique strengths and provide personalized recommendations for growth.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <div className="card h-full">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary-500">
                      <Users className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-800">Comprehensive Support</h3>
                    <p className="mt-2 text-base text-gray-500">
                      Access to therapy plans, professional directory, and supportive parent community.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <div className="card h-full">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary-500">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-800">Privacy & Security</h3>
                    <p className="mt-2 text-base text-gray-500">
                      Your family's data is protected with enterprise-grade security and strict privacy protocols.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <div className="card h-full">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary-500">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-800">Immediate Results</h3>
                    <p className="mt-2 text-base text-gray-500">
                      Get comprehensive results and personalized recommendations immediately after completing the screening.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-800 sm:text-4xl">
                Trusted by Families Across India
              </h2>
              <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                Real stories from parents who found clarity and support through TheraSync
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="card">
                <div className="flex items-center mb-4">
                  <img
                    className="h-12 w-12 rounded-full"
                    src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Parent testimonial"
                  />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-800">Priya M.</h4>
                    <p className="text-sm text-gray-500">Mother of 4-year-old</p>
                  </div>
                </div>
                <blockquote className="text-gray-600">
                  "TheraSync helped us understand Arjun's unique way of seeing the world. The screening was so gentle, and the personalized therapy plan has made such a difference in his development."
                </blockquote>
                <div className="mt-4 flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="flex items-center mb-4">
                  <img
                    className="h-12 w-12 rounded-full"
                    src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Parent testimonial"
                  />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-800">Raj S.</h4>
                    <p className="text-sm text-gray-500">Father of 3-year-old</p>
                  </div>
                </div>
                <blockquote className="text-gray-600">
                  "The AI screening was incredibly accurate and gave us insights we never would have noticed. The community support has been invaluable for our family's journey."
                </blockquote>
                <div className="mt-4 flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="flex items-center mb-4">
                  <img
                    className="h-12 w-12 rounded-full"
                    src="https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Parent testimonial"
                  />
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-800">Meera K.</h4>
                    <p className="text-sm text-gray-500">Mother of 5-year-old</p>
                  </div>
                </div>
                <blockquote className="text-gray-600">
                  "TheraSync's strengths-based approach changed how we see our daughter's autism. She's not broken - she's beautifully different, and now we know how to support her gifts."
                </blockquote>
                <div className="mt-4 flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to understand your child better?
            </h2>
            <p className="mt-4 text-xl text-primary-100">
              Join thousands of families who have found clarity and support through TheraSync
            </p>
            <div className="mt-8">
              <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-50 text-lg px-8 py-4">
                Start Your Child's Screening
              </Link>
            </div>
            <p className="mt-4 text-sm text-primary-200">
              Free screening • No credit card required • Immediate results
            </p>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default LandingPage;