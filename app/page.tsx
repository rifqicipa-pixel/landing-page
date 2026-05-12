"use client";

import { useEffect, useRef } from "react";
import { Lenis } from "@studio-freight/react-lenis";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight, Sparkles, Rocket, Layers, Bolt } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const layerOneRef = useRef<HTMLDivElement>(null);
  const layerTwoRef = useRef<HTMLDivElement>(null);
  const layerThreeRef = useRef<HTMLDivElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(layerOneRef.current, {
        y: -70,
        x: 8,
        rotation: 2,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(layerTwoRef.current, {
        y: -130,
        x: -18,
        rotation: -4,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(layerThreeRef.current, {
        y: -200,
        x: 20,
        rotation: 5,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-blob", {
        y: (index) => (index % 2 === 0 ? -80 : -40),
        x: (index) => (index % 2 === 0 ? 12 : -12),
        rotation: (index) => (index % 2 === 0 ? 4 : -4),
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".feature-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.16,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featureRef.current,
            start: "top 85%",
            end: "bottom 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".story-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.18,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 90%",
            end: "bottom 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".floating-card",
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featureRef.current,
            start: "top 90%",
            end: "bottom 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".cta-panel",
        { opacity: 0, y: 35, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#cta",
            start: "top 90%",
            end: "bottom 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <Lenis options={{
      duration: 1.4,
      easing: (t) => t,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchMultiplier: 1.5,
      touchInertiaMultiplier: 0.4,
      wheelMultiplier: 1.1,
      orientation: "vertical",
      gestureOrientation: "vertical",
      autoResize: true,
    }}>
      <main className="relative overflow-hidden bg-slate-950 text-slate-50">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(circle_at_top,#67e8f9_0%,transparent_60%)] opacity-25 blur-3xl" />

        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4 sm:px-10">
            <div className="text-lg font-semibold tracking-tight text-cyan-300">Parallax Lab</div>
            <nav className="flex flex-wrap gap-4 text-sm text-slate-300 md:gap-8">
              <a href="#features" className="transition hover:text-white">Fitur</a>
              <a href="#story" className="transition hover:text-white">Story</a>
              <a href="#cta" className="transition hover:text-white">Start</a>
            </nav>
            <a href="#cta" className="rounded-full border border-cyan-400/30 bg-white/5 px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-400/10">
              Launch
            </a>
          </div>
        </header>

        <motion.section ref={heroRef} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal} className="relative min-h-[100vh] px-6 py-24 sm:px-10">
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: "easeOut" }} className="hero-blob absolute left-8 top-24 h-36 w-36 rounded-full bg-cyan-400/15 blur-3xl sm:left-16 sm:top-20 sm:h-52 sm:w-52" />
          <div className="hero-blob absolute right-8 top-28 h-52 w-52 rounded-[2.5rem] bg-fuchsia-500/15 blur-3xl sm:right-16 sm:top-16 sm:h-72 sm:w-72" />
          <div className="hero-blob absolute left-1/2 top-[22rem] h-44 w-44 -translate-x-1/2 rounded-full bg-lime-400/15 blur-3xl sm:left-[55%] sm:top-32" />
          <div className="hero-blob absolute bottom-20 left-1/3 h-24 w-24 rounded-full bg-slate-50/5 blur-2xl" />

          <div className="relative mx-auto flex max-w-6xl flex-col gap-10 pt-10 sm:pt-16">
            <motion.div initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.9 }}>
              <p className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-cyan-200 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
                Smooth scroll + parallax
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Landing page paralaks dengan gerak yang halus dan aesthetic.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Desain responsif, tidak kaku, dan menyesuaikan tampilan mobile agar pengalaman pengunjung tetap nyaman.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} href="#cta" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                  Mulai Sekarang <ArrowRight size={18} />
                </motion.a>
                <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} href="#features" className="inline-flex items-center justify-center rounded-full border border-slate-600/60 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:text-white">
                  Jelajahi Fitur
                </motion.a>
              </div>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { title: "Animasi Scroll", description: "Transisi mulus antar section dengan efek yang terasa modern.", icon: <Sparkles size={20} /> },
                { title: "Layer Parallax", description: "Lapisan visual bergerak dengan kecepatan berbeda untuk sensasi depth.", icon: <Layers size={20} /> },
                { title: "Responsif", description: "Tampilan optimal untuk mobile, tablet, dan desktop.", icon: <Bolt size={20} /> },
              ].map((item) => (
                <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.75, delay: 0.1 }} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-[0_32px_120px_-48px_rgba(15,23,42,0.8)]">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-cyan-300">
                    {item.icon}
                  </div>
                  <h2 className="text-xl font-semibold text-white">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-5 sm:flex-row sm:items-center">
            <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.25 }} className="floating-card rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-[0_28px_90px_-40px_rgba(15,23,42,0.9)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Visual</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Efek Depth yang Ringan</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">Layer, blur, dan highlight bekerja bersama sebagai sistem visual yang rapi.</p>
            </motion.div>
            <div className="floating-card rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-[0_28px_90px_-40px_rgba(15,23,42,0.9)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Mobile</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Layout yang Mudah Dibaca</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">Komponen menumpuk dengan rapi di layar kecil untuk tetap nyaman dilihat.</p>
            </div>
          </div>
        </motion.section>

        <motion.section id="features" ref={featureRef} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={sectionReveal} className="relative overflow-hidden border-t border-white/10 px-6 py-24 sm:px-10">
          <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,#0f172a_0%,transparent_80%)]" />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ duration: 0.9 }} className="relative mx-auto mb-16 max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Apa yang membedakan</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Experience scroll yang elegan.</h2>
            <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
              Setiap section dirancang untuk terbuka dengan animasi halus saat pengunjung menggulir ke bawah.
            </p>
          </motion.div>

          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal} className="relative grid gap-6 lg:grid-cols-3">
            {[
              { title: "Gerakan Berlapis", body: "Elemen bergerak pada kecepatan berbeda untuk depth yang nyata.", accent: "bg-cyan-500/15" },
              { title: "Transisi Halus", body: "Fade, scale, dan slide bergerak saat konten muncul di viewport.", accent: "bg-fuchsia-500/15" },
              { title: "Responsif Cepat", body: "Tampilan optimal di desktop, tablet, dan layar ponsel.", accent: "bg-emerald-500/15" },
            ].map((item) => (
              <motion.article key={item.title} whileHover={{ y: -8, scale: 1.02 }} transition={{ duration: 0.25 }} className="feature-card rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
                <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl ${item.accent} text-white`}>
                  <Rocket size={22} />
                </div>
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.body}</p>
              </motion.article>
            ))}
          </motion.section>
        </motion.section>

        <motion.section id="story" ref={storyRef} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal} className="relative px-6 py-24 sm:px-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 rounded-[2rem] border border-white/10 bg-slate-900/60 p-10 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl md:flex-row md:p-16">
            <div className="flex-1">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Cerita</p>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Landing page yang bergerak bersama scroll.</h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Gunakan konsep paralaks untuk membangun halaman yang terasa modern, dengan tegas mengomunikasikan pesan merek dan memimpin pengguna menuju tindakan.
              </p>
            </div>
            <div className="space-y-5">
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.25 }} className="story-card rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 text-slate-200 shadow-xl shadow-black/20">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200">01</span>
                  <div>
                    <h3 className="font-semibold text-white">Konsep otentik</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">Sajikan pesan unik Anda dengan visualisasi bergerak yang elegan.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.25 }} className="story-card rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 text-slate-200 shadow-xl shadow-black/20">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-200">02</span>
                  <div>
                    <h3 className="font-semibold text-white">Efek dinamis</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">Tarik perhatian pengunjung tanpa mengorbankan kenyamanan membaca.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <section id="cta" className="border-t border-white/10 px-6 py-24 sm:px-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={sectionReveal} className="mx-auto max-w-4xl rounded-[2.5rem] border border-cyan-400/10 bg-gradient-to-r from-slate-900/95 via-slate-950/95 to-slate-900/95 p-10 shadow-[0_40px_120px_-30px_rgba(34,211,238,0.15)] backdrop-blur-xl cta-panel">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Bergabung sekarang</p>
                <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Buat pengalaman web yang mengesankan.</h2>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} href="#" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                  Mulai Proyek <ArrowRight size={18} />
                </motion.a>
                <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} href="#features" className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:text-white">
                  Lihat Demo
                </motion.a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </Lenis>
  );
}
