import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./App.css";
import divney from "./assets/divney.png";
import lynktik from "./assets/lynktik.png";
import portfolio from "./assets/portfolio.png";
import serviceHub from "./assets/serviceHub.png";
import srms from "./assets/srms.png";
import weather from "./assets/weather-app.png";
import wirelay from "./assets/wirelay.png";
import brandWebsite from "./assets/reviews/brand-website.jpg";
import customerTrust from "./assets/reviews/customer-trust.jpg";
import designFeedback from "./assets/reviews/design-feedback.jpg";
import easierEnquiries from "./assets/reviews/easier-enquiries.jpg";
import productBrowsing from "./assets/reviews/product-browsing.jpg";
import websiteOrders from "./assets/reviews/website-orders.jpg";

const email = "jpatience549@gmail.com";
const projects = [
  { title: "Deravin Global", category: "Business websites", kind: "Client project", image: divney, description: "A responsive corporate website for a UK-based company, bringing its services, founder story and contact information together.", delivered: "Corporate web presence · Responsive layouts · Service pages", note: "Archived screenshot showing the client’s earlier Divney branding." },
  { title: "Veleety", category: "Digital products", kind: "Founder-led product", image: lynktik, description: "A creator platform that brings content creation and creator tools together. Built and developed under Veleety Limited.", delivered: "Creator tools · User-facing product · Web application", note: "Early product screenshot from its former Lynktik identity.", demo: "https://www.veleety.com/" },
  { title: "Service Hub", category: "Digital products", kind: "Software project", image: serviceHub, description: "A platform designed to connect customers with phone repair and maintenance technicians.", delivered: "Service discovery · Booking workflows", github: "https://github.com/fatieeeaminuuu/MIH-project.git" },
  { title: "Portfolio Website", category: "Business websites", kind: "Personal project", image: portfolio, description: "A responsive digital portfolio for communicating expertise and showcasing selected work.", delivered: "Responsive layout · Project gallery", github: "https://github.com/patience9090/portfolio" },
  { title: "Student Record Management", category: "Engineering", kind: "Software project", image: srms, description: "A full-stack system with authentication, profiles and student records management.", delivered: "Authentication · Records management · REST APIs", github: "https://github.com/IT-Climax/it_farms.git" },
  { title: "Weather App", category: "Engineering", kind: "Software project", image: weather, description: "A responsive weather application displaying weather updates and forecasts.", delivered: "API integration · Responsive UI", github: "https://github.com/patience9090/weather_app.git" },
  { title: "WiRelay", category: "Engineering", kind: "In development", image: wirelay, description: "A Windows and Android application exploring Wi-Fi sharing without a traditional hotspot.", delivered: "Desktop and mobile development", github: "https://github.com/patience9090/WiRelay" }
];

const services = [
  { title: "Business websites", text: "A professional online presence that clearly explains your services, establishes credibility and makes it easy for customers to reach you." },
  { title: "Landing pages", text: "Focused pages for campaigns, launches and offers, with a clear customer journey and prominent calls to action." },
  { title: "E-commerce websites", text: "Online storefronts designed around product discovery, clear product information and a straightforward buying experience." },
  { title: "Custom software", text: "Web applications, dashboards, APIs and digital products built around your business requirements." }
];
const filters = ["Featured", "All", "Business websites", "Digital products", "Engineering"];
const featured = projects.slice(0, 4);
const testimonials = [
  {
    id: "easier-enquiries",
    quote: "Having a website has made it so much easier for potential customers to discover my services and send enquiries without waiting for me to respond on social media. I wish I had done this sooner 🙏 🙏",
    screenshot: easierEnquiries,
  },
  {
    id: "brand-website",
    quote: "For the longest time, I depended entirely on social media to promote my business. Now I have a professional online space that belongs to my brand.",
    screenshot: brandWebsite,
  },
  {
    id: "product-browsing",
    quote: "No more answering the same questions about prices and available products every day! 😂 Customers can now browse my products directly on my website. This is exactly what my business needed. Thank youuuu veleety team",
    screenshot: productBrowsing,
  },
  {
    id: "customer-trust",
    quote: "Before getting my website, I struggled to convince potential customers that my business was legitimate. Now I can confidently send them my website link, and everything they need to know is right there!",
    screenshot: customerTrust,
  },
  {
    id: "website-orders",
    quote: "It's been a month since I got a business website\nAnd let me tell you people have been placing orders from me. I'm so overwhelmed.\nAll I can say is thank you so much for your wonderful work",
    screenshot: websiteOrders,
  },
  {
    id: "design-feedback",
    quote: "This beats my imagination\nI love the color\nIt came out well",
    screenshot: designFeedback,
  },
];

function Contact() {
  const [state, setState] = useState({ type: "", message: "" });
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setState({ type: "sending", message: "Sending your enquiry…" });
    try {
      const response = await fetch("https://formspree.io/f/mgojybzv", { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setState({ type: "success", message: "Thank you. Your enquiry has been sent." });
    } catch {
      setState({ type: "error", message: "We couldn't send your enquiry. Please try again or contact us by email." });
    }
  }
  return <section id="contact" className="contact section"><div className="wrap contact-grid">
    <div><p className="eyebrow light">START A PROJECT</p><h2>Let's build something that works for your business.</h2><p>Tell us what you need, your preferred timeline and your budget. We'll discuss the right approach before you commit.</p><a className="contact-email" href={`mailto:${email}`}>{email}</a><p className="small">Based in Nigeria · Working with clients remotely</p></div>
    <form className="inquiry" onSubmit={submit}>
      <div className="form-row"><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
      <label>What do you need?<select name="subject" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Other / collaboration</option></select></label>
      <label>Tell us about your project<textarea name="message" rows="5" required placeholder="Your goals, timeline and estimated budget" /></label>
      <button className="button primary" disabled={state.type==="sending"}>{state.type==="sending"?"Sending…":"Send project enquiry"}</button>
      {state.message && <p role="status" className={`form-message ${state.type}`}>{state.message}</p>}
    </form>
  </div></section>;
}

export default function App() {
  const [filter, setFilter] = useState("Featured");
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState(false);
  const dialog = useRef(null);
  const visible = filter === "Featured" ? featured : filter === "All" ? projects : projects.filter(p=>p.category===filter);
  const links = [["Work","#projects"],["Services","#services"],["Reviews","#testimonials"],["Process","#process"],["About","#about"]];
  function openProject(project) { flushSync(() => setSelected(project)); dialog.current.showModal(); }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header"><div className="wrap nav">
      <a href="#home" className="brand" aria-label="Patience Joseph, home"><span className="brand-mark">pj.</span><span>Patience<span className="brand-last"> Joseph</span></span></a>
      <button className="menu-toggle" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"Close":"Menu"}</button>
      <nav className={menu?"nav-links open":"nav-links"} aria-label="Main navigation">{links.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}<a className="button primary mobile-cta" href="#contact" onClick={()=>setMenu(false)}>Start a project</a></nav>
      <a className="button primary desktop-cta" href="#contact">Start a project</a>
    </div></header>
    <main id="main">
    <section id="home" className="hero"><div className="wrap hero-grid">
      <div className="hero-copy"><p className="eyebrow">WEBSITE & SOFTWARE DEVELOPMENT</p><h1>Websites and software built for <em>real businesses.</em></h1><p className="hero-intro">We design and develop websites and software that communicate your value, make your business easier to discover, and turn ideas into usable products.</p><div className="actions"><a className="button primary" href="#projects">Explore our work</a><a className="button secondary" href="#contact">Discuss your project</a></div><p className="byline">Founder-led by Patience Joseph · Veleety Limited</p></div>
      <div className="hero-art"><div className="browser-frame"><div className="frame-bar"><span></span><span></span><span></span><small>Selected work</small></div><img src={divney} alt="Archived screenshot of Deravin Global's corporate website" /></div><div className="hero-caption"><div><strong>Deravin Global</strong><span>Corporate website · Archived project preview</span></div><button className="text-link" onClick={()=>openProject(projects[0])}>View project</button></div></div>
    </div></section>
    <div className="proof"><div className="wrap proof-inner"><div><strong>Real project previews</strong><span>Explore actual work, not stock designs.</span></div><div><strong>Founder-led development</strong><span>Direct communication throughout your project.</span></div><div><strong>End-to-end solutions</strong><span>From design to working software.</span></div></div></div>
    <section id="projects" className="section work"><div className="wrap"><div className="section-head"><div><p className="eyebrow">SELECTED WORK</p><h2>See what's been built.</h2></div><p>Explore client work, founder-led products and engineering projects. Each preview uses actual project imagery.</p></div>
      <div className="filters" aria-label="Filter projects">{filters.map(item=><button key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div>
      <div className="project-grid">{visible.map(project=><article className="project" key={project.title}><button className="project-image" onClick={()=>openProject(project)} aria-label={`View ${project.title} project`}><img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" /></button><div className="project-info"><p className="project-meta">{project.kind} · {project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="project-links"><button className="text-link" onClick={()=>openProject(project)}>View project</button>{project.demo&&<a href={project.demo} target="_blank" rel="noreferrer">Visit website</a>}</div></div></article>)}</div>
    </div></section>
    <section id="services" className="section services"><div className="wrap"><div className="section-head"><div><p className="eyebrow">WHAT WE DO</p><h2>Built around your goals.</h2></div><p>From a first website to a full digital product, choose the support that fits your business.</p></div><div className="services-grid">{services.map(service=><article key={service.title}><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" className="text-link">Discuss this service</a></article>)}</div></div></section>
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-heading">
      <div className="wrap">
        <p className="eyebrow">CLIENT REVIEWS</p>
        <h2 id="testimonials-heading">What clients say.</h2>
        <div className="services-grid">
          {testimonials.map(({ id, quote, screenshot }) => (
            <article key={id}>
              <blockquote id={id}>{quote}</blockquote>
              <a className="text-link" href={screenshot} target="_blank" rel="noreferrer" aria-describedby={id}>
                View original screenshot
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section id="process" className="section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">HOW WE WORK</p><h2>Know what to expect.</h2></div><p>A clear project process from initial enquiry to launch.</p></div><div className="process-grid">{[["Discover","Discuss your requirements, goals, scope and budget."],["Design","Agree on the layout, content direction and user experience."],["Build & review","Develop the site and review the agreed features together."],["Launch & handover","Prepare the agreed deliverables and discuss ongoing support."]].map(([title,desc],i)=><article key={title}><span className="step">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section id="about" className="section about"><div className="wrap about-grid"><div><p className="eyebrow">MEET THE FOUNDER</p><h2>Real expertise behind the work.</h2></div><div><h3>Patience Joseph</h3><p>Software engineer, full-stack developer and founder of Veleety Limited. My work spans responsive websites, digital products, REST APIs and cross-platform software. I combine hands-on development with a focus on business needs and usable experiences.</p><div className="founder-links"><a href="https://www.veleety.com/" target="_blank" rel="noreferrer">Veleety Limited</a><a href="https://github.com/patience9090" target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com/in/patience-joseph-a24900324" target="_blank" rel="noreferrer">LinkedIn</a></div><details id="skills"><summary>Technical expertise & professional opportunities</summary><p>React, Next.js, JavaScript, Node.js, Express, FastAPI, Python, PostgreSQL, MongoDB, REST APIs, C#/.NET and Git. Open to relevant engineering collaborations and remote roles.</p></details></div></div></section>
    <section className="section faq"><div className="wrap faq-grid"><div><p className="eyebrow">QUESTIONS</p><h2>Before you get started.</h2></div><div>{[["How much does a website cost?","Pricing depends on the project scope, features and deliverables. Share your requirements so we can discuss the appropriate package."],["What is included in my project?","The agreed scope, design, functionality, revisions and handover details are discussed before work starts."],["Can I see previous work?","Yes. The selected work section contains real project screenshots and links where available."],["Do you work with international clients?","Yes. Project discussions and delivery can be handled remotely."]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <Contact />
    </main>
    <footer><div className="wrap footer"><a href="#home" className="brand"><span className="brand-mark">pj.</span><span>Patience Joseph</span></a><p>© {new Date().getFullYear()} Patience Joseph · Founder of Veleety Limited</p><a href="#projects">Explore our work</a></div></footer>
    <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-label={selected?.title || "Project details"}>{selected&&<div className="dialog-inner"><button className="close" onClick={()=>dialog.current.close()} aria-label="Close project details">×</button><img src={selected.image} alt={`${selected.title} full project screenshot`} /><div className="dialog-copy"><p className="project-meta">{selected.kind}</p><h2>{selected.title}</h2><p>{selected.description}</p><h3>Project deliverables / scope</h3><p>{selected.delivered}</p>{selected.note&&<p className="small">{selected.note}</p>}<div className="project-links">{selected.demo&&<a href={selected.demo} target="_blank" rel="noreferrer">Visit website</a>}{selected.github&&<a href={selected.github} target="_blank" rel="noreferrer">Source on GitHub</a>}<a href="#contact" onClick={()=>dialog.current.close()} className="text-link">Discuss a similar project</a></div></div></div>}</dialog>
  </>;
}
