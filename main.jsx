import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Instagram, MapPin, Clock, ChevronDown } from 'lucide-react';
import './style.css';

const reveal = { hidden: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [0.22, 1, 0.36, 1] } } };
function App() {
  const [open, setOpen] = useState(false);
  const links = [['Story','#story'],['The space','#space'],['Menu','#menu'],['Visit us','#visit']];
  return <>
    <div className="grain" />
    <header className="nav">
      <a className="brand" href="#home" aria-label="Sensei Sushi home"><img className="brand-logo" src="/images/sensei-logo.png" alt="Sensei Sushi" /></a>
      <nav className={open ? 'links opened' : 'links'}>{links.map(([t,h])=><a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>)}<a className="nav-cta" href="#visit">Find us <ArrowUpRight size={15}/></a></nav>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.p className="eyebrow" initial={{opacity:0, y:12}} animate={{opacity:1,y:0}} transition={{delay:.2}}>A JAPANESE-INSPIRED EXPERIENCE · MANSOURA</motion.p>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:1}}>MORE THAN<br/><em>SUSHI.</em></motion.h1>
          <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}><p>Made to be discovered.<br/>Created to be remembered.</p><a href="#menu" className="round-link">EXPLORE<br/>THE MENU <ArrowUpRight size={18}/></a></motion.div>
        </div>
        <div className="hero-index">01 <span/> 04</div>
        <div className="vertical-note">CRAFT · FLAVOUR · EXPERIENCE</div>
      </section>

      <section className="intro section" id="story">
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="section-label"><span>01 / OUR STORY</span><i/></motion.div>
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="intro-grid"><h2>A little piece<br/>of Japan. <em>Right here.</em></h2><div><p className="lead">At Sensei, sushi is only the beginning.</p><p>We bring together Japanese-inspired flavours, a love for the craft, and a space made for good moments. Come for your favourites. Stay for the experience.</p><a className="text-link" href="#space">GET TO KNOW US <ArrowUpRight size={17}/></a></div></motion.div>
      </section>

      <section className="space-section" id="space">
        <div className="space-photo"><img src="/images/interior.webp" alt="The dark, lantern-lit Sensei Sushi dining space" loading="lazy"/><div className="photo-caption">THE SENSEI SPACE <span>— MANSOURA</span></div></div>
        <div className="space-copy"><span className="tiny-red">A PLACE TO SLOW DOWN</span><h2>Settle in.<br/><em>Stay awhile.</em></h2><p>Low lights, red lanterns, and a table waiting for you. Your next favourite spot is closer than you think.</p><a className="text-link" href="#visit">COME ON IN <ArrowUpRight size={17}/></a></div>
      </section>

      <section className="menu-section section" id="menu">
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="section-label"><span>02 / THE MENU</span><i/></motion.div>
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="menu-heading"><h2>Find your<br/><em>next favourite.</em></h2><p>From sushi classics to comforting bowls, explore a menu made for every kind of craving.</p></motion.div>
        <div className="menu-cards">
          {[['01','SUSHI','A little art in every bite.'],['02','RAMEN','Comfort, served steaming.'],['03','NOODLES & MORE','Big flavour. Good company.']].map(([n,t,d],i)=><motion.a href="#visit" className="menu-card" key={n} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} transition={{delay:i*.12}}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight className="card-arrow"/></motion.a>)}
        </div>
        <p className="menu-note">FULL MENU COMING SOON <span>—</span> Ask our team for today's selection.</p>
      </section>

      <section className="quote-section"><span className="kanji">味</span><p>GOOD FOOD.<br/><em>GOOD ENERGY.</em><br/>GOOD COMPANY.</p><span className="quote-line"/></section>

      <section className="visit section" id="visit">
        <div className="visit-copy"><div className="section-label"><span>03 / FIND SENSEI</span><i/></div><h2>Your table<br/>is <em>waiting.</em></h2><p>Come by, bring your people, and make a night of it.</p><div className="visit-details"><div><MapPin/><span><b>FIND US</b><small>Hay El Gamea, next to Shelter Restaurant<br/>Mansoura, Egypt</small></span></div><div><Clock/><span><b>OPENING HOURS</b><small>From 5:00 PM<br/>Until we run out</small></span></div></div><a className="primary-btn" href="https://www.google.com/maps/search/?api=1&query=Sensei+Sushi+Mansoura" target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowUpRight size={18}/></a></div>
        <div className="visit-image"><img src="/images/exterior.webp" alt="Sensei Sushi restaurant exterior and illuminated sign" loading="lazy"/><span>SEE YOU AT SENSEI.</span></div>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><img className="brand-logo" src="/images/sensei-logo.png" alt="Sensei Sushi" /></a><p>MORE THAN SUSHI. IT'S AN EXPERIENCE.</p><div className="footer-bottom"><span>© 2026 SENSEI SUSHI</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={16}/> INSTAGRAM</a><a href="#home">BACK TO TOP ↑</a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
