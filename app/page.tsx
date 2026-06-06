// Мой сайт-визитка - Матвей | Чистый код, стиль, проекты
'use client';

import { useEffect, useState } from 'react';
import { 
  FaGithub, FaTelegram, FaMapMarkerAlt, FaBullseye, 
  FaCode, FaAward, FaEnvelope, FaExternalLinkAlt, 
  FaRegClock, FaUserAstronaut, FaLaptopCode 
} from 'react-icons/fa';
import { motion } from 'framer-motion';

type GitHubRepo = {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
};

export default function Home() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/VEYMK/repos?sort=updated&per_page=6')
      .then(res => res.json())
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white overflow-x-hidden">
      
      {/* НЕОНОВЫЙ ФОН */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-700 rounded-full filter blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-700 rounded-full filter blur-[120px] opacity-20 animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600 rounded-full filter blur-[150px] opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        
        {/* ХЕДЕР С АНИМАЦИЕЙ */}
        <motion.div 
          initial="hidden" animate="visible" variants={fadeInUp}
          className="text-center mb-16"
        >
          <div className="relative inline-block group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
            <img
              src="https://github.com/VEYMK.png"
              alt="Матвей"
              className="relative w-36 h-36 rounded-full border-2 border-gray-800 shadow-2xl transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-2 border-black"></div>
          </div>
          
          <h1 className="text-6xl font-black mt-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
            Матвей
          </h1>
          <p className="text-xl text-gray-400 mt-2">
            Fullstack-разработчик | Из Амурской области во Владивосток
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <FaMapMarkerAlt className="w-4 h-4 text-purple-400" />
              <span className="text-sm">Амурская область → Владивосток</span>
            </div>
            <div className="flex items-center gap-2 backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <FaBullseye className="w-4 h-4 text-blue-400" />
              <span className="text-sm">Цель: Fullstack</span>
            </div>
          </div>
        </motion.div>

        {/* ОСНОВНАЯ СЕТКА */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ЛЕВАЯ КОЛОНКА: О себе + Стек */}
          <div className="lg:col-span-1 space-y-8">
            
            <motion.div 
              initial="hidden" whileInView="visible" variants={fadeInUp} viewport={{ once: true }}
              className="group backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaUserAstronaut className="w-6 h-6 text-purple-400" />
                <h2 className="text-2xl font-bold">Обо мне</h2>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm">
                Привет! Я Матвей. Начал свой путь в IT с нуля в мае 2026 года. 
                Учусь fullstack-разработке, чтобы переехать во Владивосток 
                и создавать полезные цифровые продукты. 
                Люблю чистый код и решать сложные задачи.
              </p>
            </motion.div>

            {/* Технологии (просто список) */}
            <motion.div 
              initial="hidden" whileInView="visible" variants={fadeInUp} viewport={{ once: true }}
              className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaLaptopCode className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold">Мой стек</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'TypeScript', 'React', 'Next.js', 'TailwindCSS', 'Node.js', 'PostgreSQL', 'Git'].map((tech) => (
                  <span key={tech} className="px-3 py-1.5 bg-gray-800/50 border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-blue-500 hover:bg-gray-800 transition-all">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ПРАВАЯ КОЛОНКА: Проекты с GitHub */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial="hidden" whileInView="visible" variants={fadeInUp} viewport={{ once: true }}
              className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaGithub className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold">Мои проекты</h2>
              </div>
              
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group relative overflow-hidden rounded-xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50"
                    >
                      <h3 className="font-bold text-lg text-blue-400 group-hover:text-purple-400 transition">
                        {repo.name}
                      </h3>
                      <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                        {repo.description || 'Учебный проект, демонстрирующий мои навыки.'}
                      </p>
                      <div className="flex gap-4 mt-4 text-xs text-gray-500">
                        {repo.language && (
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            {repo.language}
                          </span>
                        )}
                        <span>⭐ {repo.stargazers_count}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* КОНТАКТЫ */}
        <motion.div 
          initial="hidden" whileInView="visible" variants={fadeInUp} viewport={{ once: true }}
          className="mt-12 backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="flex gap-4">
            <a href="https://github.com/VEYMK" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-gray-800 rounded-xl hover:bg-purple-600 transition-all">
              <FaGithub className="w-5 h-5" />
              GitHub
            </a>
            <a href="https://t.me/VEYMK" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-gray-800 rounded-xl hover:bg-blue-600 transition-all">
              <FaTelegram className="w-5 h-5" />
              Telegram
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <FaRegClock className="text-green-400 animate-pulse" />
            <span>Открыт к стажировке и junior-позициям</span>
          </div>
        </motion.div>

        {/* ПОДВАЛ */}
        <div className="text-center mt-12 text-gray-500 text-sm border-t border-white/10 pt-8">
          © 2026 Матвей. Путь из Амурской области во Владивосток
        </div>
      </div>
    </div>
  );
}