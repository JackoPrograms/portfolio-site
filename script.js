document.addEventListener('DOMContentLoaded',()=>{initAll()})
function initAll(){initLenis();initCursor();initWebGL();initNav();initScrollAnimations();initMagneticButtons();initHamburger();initSkillBars();initCounters();initFormFocus()}

/* ===== Lenis Smooth Scroll ===== */
let lenis;function initLenis(){lenis=new Lenis({duration:1.2,easing:(t)=>Math.min(1,1.001-Math.pow(2,-10*t)),direction:'vertical',gestureDirection:'vertical',smooth:true,smoothTouch:false,touchMultiplier:2});function raf(time){lenis.raf(time);requestAnimationFrame(raf)}requestAnimationFrame(raf);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add((time)=>{lenis.raf(time*1000)});gsap.ticker.lagSmoothing(0)}

/* ===== Custom Cursor ===== */
function initCursor(){const glow=document.querySelector('.cursor-glow'),dot=document.querySelector('.cursor-dot');if(!glow||!dot||window.matchMedia('(pointer:coarse)').matches)return;let mx=0,my=0,gx=0,gy=0,dx=0,dy=0;document.addEventListener('mousemove',(e)=>{mx=e.clientX;my=e.clientY});function animate(){gx+=(mx-gx)*.15;gy+=(my-gy)*.15;dx+=(mx-dx)*.35;dy+=(my-dy)*.35;glow.style.transform=`translate(${gx-20}px,${gy-20}px)`;dot.style.transform=`translate(${dx-3}px,${dy-3}px)`;requestAnimationFrame(animate)}animate();document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>{glow.style.width='60px';glow.style.height='60px';dot.style.width='0px';dot.style.height='0px'});el.addEventListener('mouseleave',()=>{glow.style.width='40px';glow.style.height='40px';dot.style.width='6px';dot.style.height='6px'})})}

/* ===== Navigation ===== */
function initNav(){const nav=document.querySelector('.nav'),links=document.querySelectorAll('.nav-link a');window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>80)});links.forEach(link=>{link.addEventListener('click',(e)=>{const href=link.getAttribute('href');if(href.startsWith('#')){e.preventDefault();lenis.scrollTo(href,{offset:-80})}})})}

/* ===== Hamburger Menu ===== */
function initHamburger(){const hamburger=document.querySelector('.hamburger');if(!hamburger)return;hamburger.addEventListener('click',()=>{const links=document.querySelector('.nav-links');links.classList.toggle('active');hamburger.classList.toggle('active')});document.querySelectorAll('.nav-link').forEach(link=>{link.addEventListener('click',()=>{document.querySelector('.nav-links').classList.remove('active');document.querySelector('.hamburger').classList.remove('active')})})}

/* ===== Magnetic Buttons ===== */
function initMagneticButtons(){document.querySelectorAll('.magnetic-btn').forEach(btn=>{btn.addEventListener('mousemove',(e)=>{const rect=btn.getBoundingClientRect();const x=e.clientX-rect.left-rect.width/2;const y=e.clientY-rect.top-rect.height/2;btn.style.transform=`translate(${x*.25}px,${y*.25}px)`});btn.addEventListener('mouseleave',()=>{btn.style.transform=''})})}

/* ===== Skill Bars ===== */
function initSkillBars(){const cards=document.querySelectorAll('.skill-card');cards.forEach(card=>{const fill=card.querySelector('.skill-fill');const pct=card.dataset.skill;if(fill&&pct)fill.style.width=pct+'%'})}

/* ===== Counters ===== */
function initCounters(){const stats=document.querySelectorAll('.stat-number[data-count]');stats.forEach(stat=>{const target=parseInt(stat.dataset.count);const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){gsap.to(stat,{innerText:target,duration:2,ease:'power2.out',snap:{innerText:1},onUpdate:function(){stat.innerText=Math.round(this.targets()[0].innerText)}});observer.unobserve(stat)}})},{threshold:.5});observer.observe(stat)})}

/* ===== Form Focus ===== */
function initFormFocus(){document.querySelectorAll('.form-group input,.form-group textarea').forEach(inp=>{inp.addEventListener('focus',()=>{const group=inp.closest('.form-group');group.style.borderColor='var(--accent)'});inp.addEventListener('blur',()=>{const group=inp.closest('.form-group');group.style.borderColor=''})})}

/* ===== Scroll Animations ===== */
function initScrollAnimations(){
    // Hero entrance
    const heroTl=gsap.timeline({delay:.3})
    heroTl.to('.hero-badge',{opacity:1,y:0,duration:.8,ease:'power3.out'})
    .to('.line',{y:'0%',rotateX:0,duration:1.2,stagger:.1,ease:'expo.out'},'-=.4')
    .to('.hero-desc',{opacity:1,duration:.8,ease:'power3.out'},'-=.8')
    .to('.hero-cta',{opacity:1,duration:.8,ease:'power3.out'},'-=.6')
    .to('.hero-scroll',{opacity:1,duration:.6,ease:'power3.out'},'-=.4')
    .to('.hero-number',{opacity:.15,duration:1.2,ease:'none'})

    // Section tags & titles
    gsap.utils.toArray('.section-tag').forEach(el=>{gsap.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'},duration:.8,ease:'power3.out'})})
    gsap.utils.toArray('.section-title').forEach(title=>{const words=title.querySelectorAll('.title-word');gsap.fromTo(words,{opacity:0,y:40},{opacity:1,y:0,stagger:.06,scrollTrigger:{trigger:title,start:'top 80%',toggleActions:'play none none none'},duration:.8,ease:'power3.out'})})

    // About
    gsap.fromTo('.image-reveal',{scaleY:1},{scaleY:0,transformOrigin:'top',scrollTrigger:{trigger:'.about-image',start:'top 75%',toggleActions:'play none none none'},duration:1.2,ease:'power3.inOut'})
    gsap.fromTo('.about-text',{opacity:0,y:30},{opacity:1,y:0,scrollTrigger:{trigger:'.about-content',start:'top 75%',toggleActions:'play none none none'},duration:.8,stagger:.15,ease:'power3.out'})
    gsap.fromTo('.about-stats',{opacity:0,y:30},{opacity:1,y:0,scrollTrigger:{trigger:'.about-stats',start:'top 85%',toggleActions:'play none none none'},duration:.8,ease:'power3.out'})

    // Skills
    gsap.utils.toArray('.skill-card').forEach((card,i)=>{gsap.fromTo(card,{opacity:0,y:50},{opacity:1,y:0,scrollTrigger:{trigger:card,start:'top 85%',toggleActions:'play none none none'},duration:.8,delay:i*.1,ease:'power3.out'})})
    gsap.fromTo('.marquee-wrapper',{opacity:0},{opacity:1,scrollTrigger:{trigger:'.marquee-wrapper',start:'top 90%',toggleActions:'play none none none'},duration:1})

    // Projects
    gsap.utils.toArray('.project-item').forEach((item,i)=>{gsap.fromTo(item,{opacity:0,y:60},{opacity:1,y:0,scrollTrigger:{trigger:item,start:'top 80%',toggleActions:'play none none none'},duration:1,delay:i*.15,ease:'power3.out'})})

    // Contact
    gsap.fromTo('.contact-inner',{opacity:0,y:50},{opacity:1,y:0,scrollTrigger:{trigger:'.contact',start:'top 70%',toggleActions:'play none none none'},duration:1,ease:'power3.out'})
}

/* ===== WebGL Background ===== */
function initWebGL(){const canvas=document.getElementById('webgl-bg');if(!canvas||window.matchMedia('(pointer:coarse)').matches)return;const scene=new THREE.Scene();const camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false});renderer.setSize(window.innerWidth,window.innerHeight);renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));const geometry=new THREE.PlaneGeometry(2,2);const uniforms={u_time:{value:0},u_resolution:{value:new THREE.Vector2(window.innerWidth,window.innerHeight)},u_mouse:{value:new THREE.Vector2(.5,.5)}};const material=new THREE.ShaderMaterial({vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,1.0);}`,fragmentShader:`precision mediump float;uniform float u_time;uniform vec2 u_resolution;uniform vec2 u_mouse;varying vec2 vUv;void main(){vec2 uv=vUv;vec2 mouse=u_mouse;float dist=length(uv-mouse);float wave=sin(uv.y*8.0+dist*6.0+u_time*0.8)*0.03;float grad=smoothstep(0.0,1.0,uv.y+wave+0.2);vec3 color1=vec3(0.04,0.02,0.08);vec3 color2=vec3(0.18,0.06,0.5);vec3 color3=vec3(0.02,0.55,0.65);vec3 finalColor=mix(color1,color2,grad*0.3);finalColor+=color3*smoothstep(0.5,0.0,dist)*0.06*max(0.0,sin(u_time*0.8+dist*8.0));gl_FragColor=vec4(finalColor,1.0);}`,uniforms,transparent:true});scene.add(new THREE.Mesh(geometry,material));let mX=.5,mY=.5;let frameCount=0;document.addEventListener('mousemove',(e)=>{mX=e.clientX/window.innerWidth;mY=1.0-e.clientY/window.innerHeight});function animate(){requestAnimationFrame(animate);frameCount++;if(frameCount%3===0){uniforms.u_time.value+=.02;uniforms.u_mouse.value.x+=(mX-uniforms.u_mouse.value.x)*.03;uniforms.u_mouse.value.y+=(mY-uniforms.u_mouse.value.y)*.03;renderer.render(scene,camera)}}animate();window.addEventListener('resize',()=>{renderer.setSize(window.innerWidth,window.innerHeight);uniforms.u_resolution.value.set(window.innerWidth,window.innerHeight)})}

/* ===== Scroll skew effect on body ===== */
let lastScrollY=0;let skewTarget=0;let currentSkew=0;function scrollSkew(){if(!lenis)return;const velocity=lenis.velocity||0;skewTarget=Math.min(Math.max(velocity*.001,-2),2);currentSkew+=(skewTarget-currentSkew)*.1;document.querySelectorAll('.project-item').forEach(item=>{item.style.transform=`skewY(${currentSkew}deg)`});requestAnimationFrame(scrollSkew)}scrollSkew()
