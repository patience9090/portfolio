import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FiArrowUpRight, FiArrowRight, FiArrowLeft, FiMenu, FiX, FiCheck, FiGlobe, FiSmartphone, FiLayers, FiShoppingBag, FiLayout, FiCode, FiExternalLink } from "react-icons/fi";
import "./App.css";
import registration from "./assets/veleety-incorporation-announcement.png";
import veleetyLogo from "./assets/veleety-wordmark.png";
import promo from "./assets/veleety-business-website-promo.png";
import dvg from "./assets/dvg-global-homepage.png";
import social from "./assets/social-publishing.png";
import learning from "./assets/learning-hub.png";
import fastdash from "./assets/fastdash-dashboard.png";
import adcPrep from "./assets/adcoties-prep-dashboard.png";
import adcAdmin from "./assets/adcoties-admin-demo.png";
import avenor from "./assets/avenor-estates-homepage.png";
import kavora from "./assets/kavora-minerals-homepage.png";
import northwell from "./assets/northwell-coaching-homepage.png";
import formHue from "./assets/form-and-hue-homepage.png";
import harborwell from "./assets/harborwell-clinic-homepage.png";
import maisonVela from "./assets/maison-vela-homepage.png";
import solmere from "./assets/solmere-retreat-homepage.png";
import atlasRoute from "./assets/atlasroute-logistics-homepage.png";
import crestline from "./assets/crestline-academy-homepage.png";
import weather from "./assets/sunny-yola-weather-dashboard.png";
import serviceHub from "./assets/serviceHub.png";
import srms from "./assets/srms.png";
import wirelay from "./assets/wirelay.png";
import review1 from "./assets/reviews/brand-website.jpg";
import review2 from "./assets/reviews/customer-trust.jpg";
import review3 from "./assets/reviews/design-feedback.jpg";
import review4 from "./assets/reviews/easier-enquiries.jpg";
import review5 from "./assets/reviews/product-browsing.jpg";
import review6 from "./assets/reviews/website-orders.jpg";

const SELAR = "https://selar.com/xhq4299d1v";
// Fixed deadline: 30 December 2026, 9:55 PM West Africa Time. It never resets per visitor.
const OFFER_END = Date.parse("2026-12-30T20:55:00Z");
const reviews = [[review1,"Professional online presence"],[review2,"Building customer trust"],[review3,"Design feedback"],[review4,"Easier customer enquiries"],[review5,"Product discovery"],[review6,"Website orders"]];
const projects = [
 {name:"Veleety",type:"Products",label:"Flagship product · Feature previews",images:[social,learning],text:"A creator platform bringing content creation, publishing and learning tools into one workspace.",url:"https://www.veleety.com/"},
 {name:"Deravin Global",type:"Websites",label:"Client website",images:[dvg],text:"A corporate web presence showcasing the company's services and founder."},
 {name:"Adcoties",type:"Products",label:"Education product preview",images:[adcPrep,adcAdmin],text:"A student learning experience and accompanying administration interface."},
 {name:"FastDash",type:"Products",label:"Product dashboard preview",images:[fastdash],text:"A dashboard concept for discovering and managing meal orders."},
 {name:"Avenor Estates",type:"Websites",label:"Real estate · Design concept",images:[avenor],text:"An editorial homepage concept for a real estate brand."},
 {name:"Kavora Minerals",type:"Websites",label:"Mining · Design concept",images:[kavora],text:"A corporate homepage concept for a minerals company."},
 {name:"Northwell Coaching",type:"Websites",label:"Coaching · Design concept",images:[northwell],text:"An approachable professional coaching website concept."},
 {name:"Form & Hue",type:"Websites",label:"Creative studio · Design concept",images:[formHue],text:"A bold but minimal website concept for a design studio."},
 {name:"Harborwell Clinic",type:"Websites",label:"Healthcare · Design concept",images:[harborwell],text:"A clinic homepage that highlights the care team and puts appointment booking front and center."},
 {name:"Maison Vela",type:"Websites",label:"Fashion · Design concept",images:[maisonVela],text:"A fashion storefront that pairs a full-width collection photograph with a simple invitation to shop."},
 {name:"Solmere Retreat",type:"Websites",label:"Hospitality · Design concept",images:[solmere],text:"A boutique hotel homepage with a poolside room view and navigation for stays, experiences and dining."},
 {name:"AtlasRoute Logistics",type:"Websites",label:"Logistics · Design concept",images:[atlasRoute],text:"A freight company homepage that brings quote requests and shipment tracking into the opening screen."},
 {name:"Crestline Academy",type:"Websites",label:"Education · Design concept",images:[crestline],text:"An independent school homepage that introduces its learning community and highlights programs and admissions."},
 {name:"Sunny Yola",type:"Engineering",label:"Weather dashboard design",images:[weather],text:"A weather dashboard interface with local forecast information."},
 {name:"Service Hub",type:"Engineering",label:"Software project",images:[serviceHub],text:"A platform designed to connect customers with technicians."},
 {name:"Student Record Management",type:"Engineering",label:"Software project",images:[srms],text:"A student records system with authentication and records management."},
 {name:"WiRelay",type:"Engineering",label:"In development",images:[wirelay],text:"A Windows and Android application exploring Wi-Fi sharing."}
];
const services=[
 {icon:FiGlobe,name:"Business websites",text:"Establish credibility and give customers a place to discover what you do.",items:["Custom responsive pages","Services, about & contact pages","Search-friendly structure"]},
 {icon:FiLayout,name:"Portfolio & landing pages",text:"Present your expertise or turn an offer into a focused customer journey.",items:["Personal or company portfolios","Campaign-ready landing pages","Calls to action & enquiry links"]},
 {icon:FiShoppingBag,name:"E-commerce development",text:"Give your customers a smooth, convenient way to discover and buy products.",items:["Product catalogue & listings","Cart and payment integration","Order management features"]},
 {icon:FiLayers,name:"Web application development",text:"Create digital tools to manage your operations or launch a new product.",items:["Dashboards & user accounts","Backend APIs & databases","Authentication & integrations"]},
 {icon:FiSmartphone,name:"Mobile app development",text:"Build mobile-first experiences designed around your users' needs.",items:["Mobile app interfaces","Android & cross-platform solutions","Backend and API integration"]},
 {icon:FiCode,name:"Custom software development",text:"Translate unique business workflows into practical, maintainable software.",items:["Requirements & workflow design","Full-stack development","Testing & handover"]}
];
const routes=[["Home","/"],["Our Work","/work"],["Services","/services"],["Products","/products"],["About Us","/about"]];
function Link({to,children,className="",...props}){return <a href={"#"+to} className={className} {...props}>{children}</a>}
function Buy({children="Get your website",className=""}){return <a className={"button primary "+className} href={SELAR} target="_blank" rel="noreferrer">{children}<FiArrowUpRight aria-hidden="true"/></a>}
function Head({label,title,children}){return <div className="section-head"><div><p className="eyebrow">{label}</p><h2>{title}</h2></div>{children&&<p>{children}</p>}</div>}
function Hero({open}){return <section className="hero"><div className="wrap hero-grid"><div className="hero-copy"><div className="credential"><FiCheck/> CAC registered company</div><h1>Build with <em>confidence.</em></h1><p>We design and develop clean, modern websites, web applications and software that help businesses build credibility and serve their customers.</p><div className="actions"><Link to="/work/websites" className="button primary hero-work-cta">View websites we’ve built <FiArrowRight/></Link><Buy className="outline">Get your website</Buy></div><div className="legal-line"><span className="dot"/> Veleety Limited · Incorporated 10 December 2026</div></div><button className="registration" onClick={()=>open(registration,"Veleety Limited incorporation announcement")} aria-label="Enlarge Veleety incorporation announcement"><img src={registration} alt="Veleety Limited incorporation announcement showing the CAC certificate" fetchPriority="high"/><span>View incorporation document <FiExternalLink/></span></button></div></section>}
function Work({all=false,productsOnly=false,initialFilter="All",open}) {
  const [filter,setFilter]=useState(initialFilter);
  const [paused,setPaused]=useState(false);
  const [playing,setPlaying]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const track=useRef(null);
  const list=productsOnly?projects.filter(p=>p.type==="Products"):all?projects.filter(p=>filter==="All"||p.type===filter):projects;
  function move(dir,automatic=false){
    const el=track.current;if(!el)return;
    const rect=el.getBoundingClientRect();
    if(automatic&&(rect.bottom<=0||rect.top>=window.innerHeight||document.hidden))return;
    const card=el.querySelector(".project");
    const gap=parseFloat(getComputedStyle(el).columnGap)||0;
    const step=(card?.offsetWidth||300)+gap;
    const max=Math.max(0,el.scrollWidth-el.clientWidth);
    if(max<5)return;
    const left=dir>0&&el.scrollLeft>=max-5?0:dir<0&&el.scrollLeft<=5?max:Math.max(0,Math.min(max,el.scrollLeft+dir*step));
    el.scrollTo({left,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  useEffect(()=>{track.current?.scrollTo({left:0,behavior:"instant"});},[filter,productsOnly,all]);
  useEffect(()=>{if(paused||!playing||list.length<2)return;const interval=setInterval(()=>move(1,true),5000);return()=>clearInterval(interval);},[paused,playing,list.length]);
  return <section className="section work" id="projects"><div className="wrap">
    <Head label={productsOnly?"OUR PRODUCTS":"OUR WORK"} title={productsOnly?"Products we are building.":filter==="Websites"?"Explore our website work.":"See what we've built."}>{productsOnly?"Explore our own digital product initiatives and interface previews.":filter==="Websites"?"Browse completed website projects and clearly marked homepage design concepts.":"Explore real project work, software previews and original design concepts."}</Head>
    {all&&!productsOnly&&<div className="filters">{["All","Websites","Products","Engineering"].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div>}
    <div className="project-carousel" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
      <div className="project-grid project-track" ref={track} tabIndex="0" aria-label="Scrollable projects">{list.map(p=><article className={"project "+(p.name==="Veleety"?"flagship":"")} key={p.name}><button className="project-image" onClick={()=>open(p.images[0],p.name,p.images)} aria-label={"Preview "+p.name}><img src={p.images[0]} alt={p.name+" screenshot"} loading="lazy"/><span className="image-arrow"><FiArrowUpRight/></span></button><div className="project-info"><p className="project-meta">{p.label}</p><h3>{p.name}</h3><p>{p.text}</p><div className="project-links"><button className="text-link" onClick={()=>open(p.images[0],p.name,p.images)}>View details <FiArrowRight/></button>{p.url&&<a href={p.url} target="_blank" rel="noreferrer">Visit website <FiArrowUpRight/></a>}</div></div></article>)}</div>
      <div className="project-carousel-footer">{!all&&!productsOnly&&<Link to="/work" className="button outline">Explore all projects <FiArrowRight/></Link>}<div className="carousel-controls"><button disabled={list.length<2} onClick={()=>move(-1)} aria-label="Previous project"><FiArrowLeft/></button><button disabled={list.length<2} onClick={()=>move(1)} aria-label="Next project"><FiArrowRight/></button><button className="pause" disabled={list.length<2} onClick={()=>setPlaying(!playing)} aria-label={playing?"Pause projects":"Play projects"}>{playing?"Pause":"Play"}</button></div></div>
    </div>
  </div></section>;
}
function Services(){return <section className="section services" id="services"><div className="wrap"><Head label="WHAT WE DO" title="Built for your business.">From your first website to a complex software product, we make the technology work for you.</Head><div className="services-grid">{services.map(s=><article key={s.name}><s.icon className="service-icon"/><h3>{s.name}</h3><p>{s.text}</p><ul>{s.items.map(i=><li key={i}><FiCheck/>{i}</li>)}</ul></article>)}</div><Buy className="section-cta">Explore the website offer</Buy></div></section>}
function useOfferRemaining(){
  const [now,setNow]=useState(()=>Date.now());
  useEffect(()=>{const interval=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(interval)},[]);
  return Math.max(0,Math.ceil((OFFER_END-now)/1000));
}
function OfferBar({remaining}){
  if(!remaining)return null;
  const hh=String(Math.floor(remaining/3600)).padStart(2,"0");
  const mm=String(Math.floor(remaining%3600/60)).padStart(2,"0");
  const ss=String(remaining%60).padStart(2,"0");
  return <div className="offer-bar"><div className="wrap offer-bar-inner"><span className="bar-offer">Website offer · <strong>₦200,000</strong></span><div className="bar-timer"><span>Ends in</span><strong role="timer" aria-live="off" aria-label={hh+" hours "+mm+" minutes "+ss+" seconds"}>{hh}:{mm}:{ss}</strong></div><a href={SELAR} target="_blank" rel="noreferrer" className="bar-link">Claim offer <FiArrowUpRight/></a></div></div>;
}
function Offer({remaining}){
  const parts=[["Hours",Math.floor(remaining/3600)],["Minutes",Math.floor(remaining%3600/60)],["Seconds",remaining%60]];
  if(!remaining)return <section className="section offer"><div className="wrap expired-offer"><div><p className="eyebrow">WEBSITE DEVELOPMENT</p><h2>The limited-time offer has ended.</h2><p>Explore our services for your next website or digital product.</p></div><Link to="/services" className="button outline">View our services <FiArrowRight/></Link></div></section>;
  return <section className="section offer"><div className="wrap offer-grid"><div><p className="eyebrow">CURRENT WEBSITE OFFER</p><h2>Give your business a website customers can trust.</h2><p>Get a professionally designed business website with a custom layout, mobile-friendly experience and enquiry options.</p><div className="price">₦200,000</div><div className="offer-note"><span className="dot"/> Limited-time offer · Ends soon</div><div className="countdown-label">Offer ends in</div><div className="countdown" role="timer" aria-live="off" aria-label={parts.map(([label,value])=>value+" "+label.toLowerCase()).join(", ")}>{parts.map(([label,value],i)=><span className="countdown-part" key={label}><strong>{String(value).padStart(2,"0")}</strong><span>{label}</span>{i<2&&<span aria-hidden="true" className="countdown-colon">:</span>}</span>)}</div><p className="offer-deadline">Ends 30 December 2026 at 9:55 PM WAT.</p><Buy>Grab your website</Buy></div><img src={promo} alt="Veleety website development offer, ₦200,000" loading="lazy"/></div></section>
}
function Reviews({open}){const track=useRef(null);const [paused,setPaused]=useState(false);const [playing,setPlaying]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);function move(dir){const el=track.current;if(!el)return;const card=el.querySelector("button");const step=(card?.offsetWidth||300)+16;const max=el.scrollWidth-el.clientWidth;if(dir>0&&el.scrollLeft>=max-5){el.scrollTo({left:0,behavior:"smooth"});return;}if(dir<0&&el.scrollLeft<=5){el.scrollTo({left:max,behavior:"smooth"});return;}el.scrollBy({left:dir*step,behavior:"smooth"})}useEffect(()=>{if(paused||!playing)return;const timer=setInterval(()=>move(1),4200);return()=>clearInterval(timer)},[paused,playing]);return <section className="section reviews" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={()=>setPaused(false)}><div className="wrap"><Head label="CLIENT REVIEWS" title="What people are saying.">Feedback shared by clients about their website experiences.</Head><div className="review-track" ref={track} tabIndex="0" aria-label="Client reviews">{reviews.map(([image,label])=><button className="review-card" key={label} onClick={()=>open(image,label)}><img src={image} alt={label+" — client feedback screenshot"} loading="lazy"/><span>{label} <FiArrowUpRight/></span></button>)}</div><div className="carousel-controls"><button onClick={()=>move(-1)} aria-label="Previous review"><FiArrowLeft/></button><button onClick={()=>move(1)} aria-label="Next review"><FiArrowRight/></button><button className="pause" onClick={()=>setPlaying(!playing)}>{playing?"Pause":"Play"}</button></div></div></section>}
function About(){return <section className="section about"><div className="wrap about-grid"><div><p className="eyebrow">ABOUT US</p><h2>Good work starts with a clear purpose.</h2><p>Veleety Limited is a registered Nigerian technology company incorporated on 10 December 2026. We develop web experiences and digital products with a focus on usability, thoughtful design and practical business needs.</p><a className="text-link" href="https://www.veleety.com/" target="_blank" rel="noreferrer">Visit Veleety <FiArrowUpRight/></a></div><div className="founder"><p className="eyebrow">FOUNDER & CEO</p><h3>Patience Joseph</h3><p>I'm a software engineer, full-stack developer and founder of Veleety Limited. I bring together product strategy, interface design and software development to turn ideas into usable digital experiences.</p><p>My technical work spans responsive websites, web apps, APIs, databases and cross-platform software.</p><div className="project-links"><a href="https://linkedin.com/in/patience-joseph-a24900324" target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight/></a><a href="https://github.com/patience9090" target="_blank" rel="noreferrer">GitHub <FiArrowUpRight/></a></div></div></div></section>}
function Why(){return <section className="section why"><div className="wrap"><Head label="WHY WORK WITH US" title="Thoughtful design. Practical engineering."/><div className="why-grid">{[["Design for real users","Clear layouts, responsive interfaces and customer-friendly journeys."],["Transparent communication","We discuss requirements and scope before work begins."],["Built with care","Maintainable development, review and agreed handover."]].map(([title,desc])=><article key={title}><FiCheck/><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>}
function App(){const remaining=useOfferRemaining();const getRoute=()=>window.location.hash.replace(/^#/,"")||"/";const [route,setRoute]=useState(getRoute);const [menu,setMenu]=useState(false);const [modal,setModal]=useState(null);const [slide,setSlide]=useState(0);const dialog=useRef(null);useEffect(()=>{function onHash(){setRoute(getRoute());setMenu(false);window.scrollTo({top:0,behavior:"instant"})}window.addEventListener("hashchange",onHash);return()=>window.removeEventListener("hashchange",onHash)},[]);useEffect(()=>{const elements=document.querySelectorAll(".section");if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target)}}),{threshold:.07});elements.forEach(el=>{el.classList.add("reveal");observer.observe(el)});return()=>observer.disconnect()},[route]);function open(image,title,images=[image]){flushSync(()=>{setModal({title,images});setSlide(0)});dialog.current.showModal()}const websitesRoute=route==="/work/websites";const home=route==="/"||(!websitesRoute&&!routes.some(([,r])=>r===route));return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById("main")?.focus();document.getElementById("main")?.scrollIntoView()}}>Skip to content</a><header className="header"><OfferBar remaining={remaining}/><div className="wrap nav"><Link to="/" className="brand"><span className="brand-logo"><img src={veleetyLogo} alt="Veleety"/></span><span>Patience Joseph<small>Founder of Veleety Limited</small></span></Link><button className="menu-toggle" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<FiX/>:<FiMenu/>}</button><nav className={menu?"nav-links open":"nav-links"} aria-label="Main navigation">{routes.map(([title,to])=><Link key={to} to={to} aria-current={route===to||(websitesRoute&&to==="/work")?"page":undefined}>{title}</Link>)}<Buy className="mobile-cta">Start a project</Buy></nav><Link to="/work/websites" className="button primary nav-work">View websites <FiArrowRight/></Link></div></header><main id="main" tabIndex="-1">{home?<><Hero open={open}/><Work open={open}/><Services/><Offer remaining={remaining}/><Reviews open={open}/><Why/><About/></>:(route==="/work"||websitesRoute)?<><Work key={route} all initialFilter={websitesRoute?"Websites":"All"} open={open}/><Reviews open={open}/></>:route==="/services"?<><Services/><Why/><Offer remaining={remaining}/></>:route==="/products"?<Work all productsOnly open={open}/>:<><About/><Why/><Reviews open={open}/></>}<section className="closing"><div className="wrap closing-inner"><div><p className="eyebrow">LET'S BUILD YOUR NEXT PROJECT</p><h2>Ready to get your business online?</h2></div><Buy>Grab my website</Buy></div></section></main><footer><div className="wrap footer"><Link to="/" className="brand"><span className="brand-logo"><img src={veleetyLogo} alt="Veleety"/></span><span>Patience Joseph<small>Veleety Limited · CAC registered</small></span></Link><div className="footer-links"><Link to="/work">Our work</Link><Link to="/services">Services</Link><a href="mailto:support@veleety.com">Email us</a></div><span>© {new Date().getFullYear()} Veleety Limited.</span></div></footer><dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-label={modal?.title||"Image preview"}>{modal&&<div className="dialog-inner"><div className="dialog-header"><h3>{modal.title}</h3><button onClick={()=>dialog.current.close()} aria-label="Close image preview"><FiX/></button></div><img src={modal.images[slide]} alt={modal.title+" preview"}/>{modal.images.length>1&&<div className="modal-controls"><button onClick={()=>setSlide((slide+modal.images.length-1)%modal.images.length)} aria-label="Previous image"><FiArrowLeft/></button><span>{slide+1} / {modal.images.length}</span><button onClick={()=>setSlide((slide+1)%modal.images.length)} aria-label="Next image"><FiArrowRight/></button></div>}</div>}</dialog></>}
export default App;
