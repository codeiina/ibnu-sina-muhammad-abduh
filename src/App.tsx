import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, BookOpen, Users, Award, Clock, Sparkles, Info, Instagram, Mail, Youtube } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d5832] shadow-lg' : 'bg-[#0d5832]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 text-white">
              <span className="text-2xl">🌙</span>
              <span className="font-playfair">Sejarah Islam</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <button onClick={() => scrollToSection('beranda')} className="text-white hover:text-[#d4af37] transition-colors">Beranda</button>
              <button onClick={() => scrollToSection('pengantar')} className="text-white hover:text-[#d4af37] transition-colors">Pengantar Tokoh</button>
              <button onClick={() => scrollToSection('tokoh')} className="text-white hover:text-[#d4af37] transition-colors">Tokoh-Tokoh</button>
              <button onClick={() => scrollToSection('karya')} className="text-white hover:text-[#d4af37] transition-colors">Peninggalan & Karya</button>
              <button onClick={() => scrollToSection('timeline')} className="text-white hover:text-[#d4af37] transition-colors">Timeline</button>
              <button onClick={() => scrollToSection('eksistensi')} className="text-white hover:text-[#d4af37] transition-colors">Eksistensi Kini</button>
              <button onClick={() => scrollToSection('tentang')} className="text-white hover:text-[#d4af37] transition-colors">Tentang Website</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="lg:hidden pb-4"
            >
              <div className="flex flex-col gap-3">
                <button onClick={() => scrollToSection('beranda')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Beranda</button>
                <button onClick={() => scrollToSection('pengantar')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Pengantar Tokoh</button>
                <button onClick={() => scrollToSection('tokoh')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Tokoh-Tokoh</button>
                <button onClick={() => scrollToSection('karya')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Peninggalan & Karya</button>
                <button onClick={() => scrollToSection('timeline')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Timeline</button>
                <button onClick={() => scrollToSection('eksistensi')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Eksistensi Kini</button>
                <button onClick={() => scrollToSection('tentang')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Tentang Website</button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1671965315796-44e81832441f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwbGlicmFyeSUyMGJvb2tzfGVufDF8fHx8MTc2MTcyMDA0N3ww&ixlib=rb-4.1.0&q=80&w=1080')`
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-playfair mb-6"
          >
            Jejak Keilmuan Ibnu Sina & Muhammad Abduh
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 text-gray-200"
          >
            Menelusuri dua tokoh besar Islam yang mengubah dunia melalui ilmu dan pembaruan pemikiran.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              onClick={() => scrollToSection('pengantar')}
              className="bg-[#d4af37] hover:bg-[#b8941f] text-black px-8 py-6"
            >
              Mulai Jelajah
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Pengantar Tokoh */}
      <section id="pengantar" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1702206310832-d1aa0401af71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwbWFudXNjcmlwdCUyMGJvb2tzfGVufDF8fHx8MTc2MTc4MzgyOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Manuscript"
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div>
                <h2 className="font-playfair text-[#0d5832] mb-6">📜 Pengantar Tokoh</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Ibnu Sina dan Muhammad Abduh merupakan dua tokoh besar dalam sejarah peradaban Islam yang memiliki kontribusi luar biasa dalam bidang ilmu pengetahuan dan pemikiran. Ibnu Sina, dikenal di Barat sebagai Avicenna, adalah seorang ilmuwan dan filsuf Persia yang dianggap sebagai pelopor ilmu kedokteran modern. Sementara itu, Muhammad Abduh adalah seorang reformis Islam asal Mesir yang memperjuangkan pembaharuan pendidikan dan rasionalisasi ajaran Islam agar sesuai dengan zaman modern.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Kedua tokoh ini sama-sama menunjukkan bahwa ilmu pengetahuan dan iman dapat berjalan beriringan, serta menjadi teladan bagi generasi selanjutnya dalam mengembangkan peradaban Islam yang rasional, terbuka, dan berkemajuan.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tokoh-Tokoh */}
      <section id="tokoh" className="py-20 px-4 bg-[#f5f5f0]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-[#0d5832] mb-4">👑 Tokoh-Tokoh Besar Islam</h2>
            <p className="text-gray-700">Dua tokoh yang mengubah wajah ilmu pengetahuan dan pemikiran Islam</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Ibnu Sina */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              variants={fadeInUp}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-[#d4af37] border-2 h-full">
                <div className="h-64 relative overflow-hidden">
                  <ImageWithFallback
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgb3fEQ9AyCsW5Cr3GGLEUiDnpQWo9h-LmJg&s"
                    alt="Ibnu Sina"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-white">
                    <h3 className="font-playfair text-2xl">Ibnu Sina (Avicenna)</h3>
                    <p className="text-sm text-gray-200 mt-1">Bapak Kedokteran Modern</p>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair text-[#0d5832]">Abu Ali al-Husayn ibn Abdullah ibn Sina</CardTitle>
                  <CardDescription>980 M – 1037 M</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Ibnu Sina, yang dikenal di dunia Barat dengan nama Avicenna, lahir pada tahun 980 M di Bukhara (sekarang wilayah Uzbekistan) dan wafat pada 1037 M di Hamadan, Iran. Ia merupakan salah satu ilmuwan dan filsuf terbesar dalam sejarah peradaban Islam.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Keahliannya mencakup berbagai bidang ilmu seperti kedokteran, filsafat, logika, dan astronomi. Karya monumentalnya, <em>Canon of Medicine (Al-Qanun fi al-Tibb)</em>, menjadi dasar pembelajaran kedokteran di Eropa dan dunia Islam selama berabad-abad.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Selain itu, dalam <em>Kitab al-Shifa'</em>, Ibnu Sina menggabungkan pemikiran filsafat Yunani dengan prinsip-prinsip Islam, menjadikannya tokoh penting dalam penyatuan ilmu pengetahuan dan agama. Pemikirannya tidak hanya memengaruhi dunia Islam, tetapi juga membentuk fondasi bagi perkembangan ilmu kedokteran dan filsafat di dunia Barat.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Muhammad Abduh */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              variants={fadeInUp}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-[#d4af37] border-2 h-full">
                <div className="h-64 relative overflow-hidden">
                  <ImageWithFallback
                    src="https://tidarislam.co/wp-content/uploads/2025/01/islamic-centerdotordotidd.jpg"
                    alt="Muhammad Abduh"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-white">
                    <h3 className="font-playfair text-2xl">Muhammad Abduh</h3>
                    <p className="text-sm text-gray-200 mt-1">Pembaharu Pemikiran Islam Modern</p>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair text-[#0d5832]">Muhammad Abduh bin Hasan Khairullah</CardTitle>
                  <CardDescription>1849 M – 1905 M</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Muhammad Abduh lahir pada 1849 M di Mesir dan wafat pada 1905 M di Kairo. Ia dikenal sebagai seorang pemikir, ulama, dan pembaharu Islam modern yang memiliki peran besar dalam menghidupkan kembali semangat rasionalisme dan kemajuan dalam dunia Islam.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Sebagai murid dari Jamaluddin al-Afghani, Abduh aktif memperjuangkan pembaruan pendidikan dan pemikiran Islam agar sesuai dengan perkembangan zaman. Karya-karyanya yang terkenal antara lain <em>Tafsir Al-Manar</em> dan <em>Risalat al-Tauhid</em>, yang menekankan pentingnya penggunaan akal dalam memahami ajaran agama.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Ia juga berperan penting dalam reformasi Universitas Al-Azhar, membuka akses pendidikan bagi masyarakat luas, dan mendorong lahirnya sistem pendidikan modern di Mesir. Pemikirannya menjadi dasar bagi gerakan pembaruan Islam di berbagai belahan dunia, termasuk Indonesia.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Peninggalan & Karya */}
      <section id="karya" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-[#0d5832] mb-4">📚 Peninggalan & Karya Besar</h2>
            <p className="text-gray-700">Karya-karya monumental yang mengubah peradaban</p>
          </motion.div>

          <div className="space-y-16">
            {/* Karya Ibnu Sina */}
            <div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
              >
                <h3 className="font-playfair text-[#0d5832] mb-6 flex items-center gap-2">
                  <span className="text-3xl">📖</span>
                  Karya-karya Ibnu Sina
                </h3>
              </motion.div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  variants={fadeInUp}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                    <CardContent className="pt-6">
                      <div className="text-5xl text-center mb-4">⚕️</div>
                      <h4 className="font-playfair text-[#0d5832] text-center mb-2">Canon of Medicine</h4>
                      <p className="text-sm text-gray-600 text-center mb-3 italic">(Al-Qanun fi al-Tibb)</p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Ensiklopedia kedokteran yang dijadikan rujukan utama di universitas Eropa selama lebih dari 500 tahun. Karya ini mencakup berbagai topik seperti anatomi, farmakologi, penyakit menular, dan pengobatan.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  variants={fadeInUp}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                    <CardContent className="pt-6">
                      <div className="text-5xl text-center mb-4">🧠</div>
                      <h4 className="font-playfair text-[#0d5832] text-center mb-2">Kitab al-Shifa'</h4>
                      <p className="text-sm text-gray-600 text-center mb-3 italic">(The Book of Healing)</p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Karya monumental dalam filsafat, logika, dan ilmu pengetahuan alam. Buku ini merupakan ensiklopedia komprehensif yang menggabungkan pemikiran Aristotelian dengan filsafat Islam.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  variants={fadeInUp}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                    <CardContent className="pt-6">
                      <div className="text-5xl text-center mb-4">✨</div>
                      <h4 className="font-playfair text-[#0d5832] text-center mb-2">Kitab an-Najah</h4>
                      <p className="text-sm text-gray-600 text-center mb-3 italic">(The Book of Salvation)</p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Ringkasan pemikiran filsafatnya yang kompleks, dirancang untuk memberikan pemahaman yang lebih mudah diakses tentang filsafat dan metafisika Islam.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            {/* Karya Muhammad Abduh */}
            <div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
              >
                <h3 className="font-playfair text-[#0d5832] mb-6 flex items-center gap-2">
                  <span className="text-3xl">🕋</span>
                  Karya-karya Muhammad Abduh
                </h3>
              </motion.div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  variants={fadeInUp}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                    <CardContent className="pt-6">
                      <div className="text-5xl text-center mb-4">📖</div>
                      <h4 className="font-playfair text-[#0d5832] text-center mb-2">Tafsir Al-Manar</h4>
                      <p className="text-sm text-gray-600 text-center mb-3 italic">(The Lighthouse Commentary)</p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Tafsir Al-Qur'an dengan pendekatan rasional dan modern yang menggabungkan pemahaman klasik dengan kebutuhan kontemporer. Karya ini menjadi rujukan penting bagi pemikiran Islam progresif.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  variants={fadeInUp}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                    <CardContent className="pt-6">
                      <div className="text-5xl text-center mb-4">💡</div>
                      <h4 className="font-playfair text-[#0d5832] text-center mb-2">Risalat al-Tauhid</h4>
                      <p className="text-sm text-gray-600 text-center mb-3 italic">(The Theology of Unity)</p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Buku pemikiran yang menekankan keseimbangan antara akal dan wahyu. Karya ini menjadi fondasi bagi pemikiran teologi Islam modern yang rasional dan terbuka.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  variants={fadeInUp}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                    <CardContent className="pt-6">
                      <div className="text-5xl text-center mb-4">🎓</div>
                      <h4 className="font-playfair text-[#0d5832] text-center mb-2">Reformasi Al-Azhar</h4>
                      <p className="text-sm text-gray-600 text-center mb-3 italic">(Modernization of Islamic Education)</p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Pembaruan pendidikan di Al-Azhar yang membuka jalan bagi sistem pendidikan modern di dunia Islam, mengintegrasikan ilmu pengetahuan umum dengan studi keislaman.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-20 px-4 bg-[#f5f5f0]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-[#0d5832] mb-4">📅 Timeline Perjalanan Hidup</h2>
            <p className="text-gray-700">Tahun-tahun penting dalam kehidupan kedua tokoh besar</p>
          </motion.div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#d4af37] hidden md:block"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {/* 980 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <h3 className="font-playfair text-[#0d5832]">980 M</h3>
                    <p className="text-gray-700">Ibnu Sina lahir di Bukhara, Persia (sekarang Uzbekistan)</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-[#d4af37]">
                      <span className="text-2xl">👶</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Ibnu Sina</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 1037 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <div className="bg-white p-4 rounded-lg shadow-md border-r-4 border-[#d4af37] md:inline-block md:ml-auto">
                      <span className="text-2xl">📚</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Ibnu Sina</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <h3 className="font-playfair text-[#0d5832]">1037 M</h3>
                    <p className="text-gray-700">Ibnu Sina wafat di Hamadan setelah meninggalkan warisan ilmu yang luar biasa</p>
                  </div>
                </div>
              </motion.div>

              {/* 1849 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <h3 className="font-playfair text-[#0d5832]">1849 M</h3>
                    <p className="text-gray-700">Muhammad Abduh lahir di Mesir pada masa kolonialisme</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-[#d4af37]">
                      <span className="text-2xl">👶</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Muhammad Abduh</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 1905 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <div className="bg-white p-4 rounded-lg shadow-md border-r-4 border-[#d4af37] md:inline-block md:ml-auto">
                      <span className="text-2xl">🕌</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Muhammad Abduh</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <h3 className="font-playfair text-[#0d5832]">1905 M</h3>
                    <p className="text-gray-700">Muhammad Abduh wafat di Kairo setelah membawa pembaruan besar dalam dunia Islam</p>
                  </div>
                </div>
              </motion.div>

              {/* Sekarang */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <h3 className="font-playfair text-[#0d5832]">2025 – Sekarang</h3>
                    <p className="text-gray-700">Pemikiran mereka masih dipelajari di dunia Islam dan Barat</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#d4af37] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-gradient-to-br from-[#0d5832] to-[#166043] p-4 rounded-lg shadow-md border-l-4 border-[#d4af37] text-white">
                      <span className="text-2xl">✨</span>
                      <p className="text-sm mt-2">Tokoh: Keduanya</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Eksistensi Kini */}
      <section id="eksistensi" className="py-20 px-4 bg-gradient-to-br from-[#0d5832] to-[#166043] text-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="font-playfair mb-4">🌍 Eksistensi Kini</h2>
            <p className="text-gray-200">Warisan yang masih hidup hingga hari ini</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={fadeInUp}
            className="mb-12"
          >
            <div className="bg-white/10 backdrop-blur-lg border-[#d4af37] border-2 rounded-lg p-8">
              <p className="text-gray-200 leading-relaxed mb-6">
                Hingga kini, karya-karya Ibnu Sina masih menjadi rujukan dalam sejarah kedokteran, sementara metode berpikir rasionalnya menginspirasi banyak ilmuwan Muslim modern. Pemikiran Muhammad Abduh tentang reformasi pendidikan dan rasionalisme Islam menjadi dasar bagi banyak gerakan pembaruan di dunia Muslim, termasuk di Indonesia.
              </p>
              <p className="text-gray-200 leading-relaxed">
                Nilai-nilai pemikiran mereka terus hidup dalam kurikulum pendidikan, kajian filsafat, hingga dialog antaragama. Kedua tokoh ini membuktikan bahwa Islam adalah agama yang mendorong kemajuan ilmu pengetahuan dan pemikiran kritis.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Kutipan Ibnu Sina */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              variants={fadeInUp}
            >
              <Card className="bg-white/10 backdrop-blur-lg border-[#d4af37] border-2 h-full">
                <CardHeader>
                  <CardTitle className="font-playfair text-white flex items-center gap-2">
                    <span>⚕️</span>
                    Ibnu Sina
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-[#d4af37]/20 p-6 rounded-lg border-l-4 border-[#d4af37]">
                    <p className="text-xl text-white italic mb-3">
                      "Pengetahuan adalah cahaya yang tak pernah padam."
                    </p>
                    <p className="text-sm text-gray-300">
                      Kutipan ini mencerminkan keyakinan Ibnu Sina bahwa ilmu pengetahuan adalah warisan abadi yang terus menerangi generasi demi generasi.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Kutipan Muhammad Abduh */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              variants={fadeInUp}
            >
              <Card className="bg-white/10 backdrop-blur-lg border-[#d4af37] border-2 h-full">
                <CardHeader>
                  <CardTitle className="font-playfair text-white flex items-center gap-2">
                    <span>🕌</span>
                    Muhammad Abduh
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-[#d4af37]/20 p-6 rounded-lg border-l-4 border-[#d4af37]">
                    <p className="text-xl text-white italic mb-3">
                      "Islam tidak menentang akal, justru akal adalah bagian dari iman."
                    </p>
                    <p className="text-sm text-gray-300">
                      Muhammad Abduh menekankan bahwa rasionalitas dan keimanan tidak bertentangan, melainkan saling melengkapi dalam pemahaman Islam yang sejati.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tentang Website */}
      <section id="tentang" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center"
          >
            <h2 className="font-playfair text-[#0d5832] mb-6">🕌 Tentang Website</h2>
            <div className="bg-[#f5f5f0] p-8 rounded-lg border-t-4 border-[#d4af37]">
              <p className="text-gray-700 leading-relaxed mb-4">
                Website ini bertujuan menjadi sumber pengetahuan bagi pelajar dan masyarakat umum agar lebih mengenal tokoh-tokoh Islam besar yang memberi kontribusi penting bagi dunia ilmu pengetahuan dan pemikiran modern.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Website ini dibuat untuk menumbuhkan semangat belajar dan mengenal lebih dekat sosok Ibnu Sina dan Muhammad Abduh yang telah memberi kontribusi luar biasa bagi dunia ilmu dan pemikiran Islam. Melalui pemahaman yang mendalam tentang warisan mereka, kita dapat terinspirasi untuk terus mengembangkan ilmu pengetahuan dengan tetap berpegang pada nilai-nilai keislaman.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d5832] text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm text-gray-300 text-center">
              © 2025 Sejarah Tokoh Islam | Kelompok 6
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}