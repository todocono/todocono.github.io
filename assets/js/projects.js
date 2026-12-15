const projects = [
  {
    id: "portfolio-20",
    thumbnail: "assets/img/portfolio/haptic-harness.svg",
    image: "assets/img/portfolio/haptic-harness.svg",
    title: "HapticHarness — Wearable Haptic Communication",
    tags: ["accessibility","Pcomp"],
    link: "https://www.utm.utoronto.ca/main-news/signals-summit-utm-prof-creates-sensory-vest-deafblind-everest-climber",
    linkText: "University of Toronto Mississauga",
    description: "How can a climbing partner communicate directions through touch? I contributed electronics engineering and accessibility expertise to HapticHarness, a wearable system that translates directions into vibration patterns at the shoulders and waist. I worked with DeafBlind mountaineer Dr. Karolina Pakėnaitė, Dr. Leon Lu at the University of Toronto Mississauga, Hapticlabs and designer Hayley Stolee-Smith as Karolina prepared for an attempt to climb Mount Everest.",
    resources: [
      {"label":"U of T Magazine","href":"https://magazine.utoronto.ca/research-ideas/haptic-communication-wearable/"}
    ]
  },
  {
    id: "portfolio-11",
    title: "DigiCrip — Digital Art Residency and Exhibition",
    tags: ["accessibility"],
    thumbnail: "assets/img/portfolio/thumbs/digicrip.jpg",
    image: "assets/img/portfolio/digicrip.jpg",
    link: "https://www.youtube.com/watch?v=3peBH448Ku0",
    linkText: "Watch the exhibition",
    description: "As part of my doctoral research at Carleton University, I organized a residency for six digital artists with disabilities. As the artists developed original work, we explored how new input devices fit into their creative routines and when they got in the way. The residency culminated in an exhibition at NYU Shanghai’s Interactive Media Arts Gallery and led me to explore art residencies as a research method in HCI."
  },
  {
    id: "portfolio-10",
    title: "Adaptive Stylus — Accessible Pen-Based Interaction",
    tags: ["accessibility","Pcomp"],
    thumbnail: "assets/img/portfolio/thumbs/TEI.jpg",
    image: "assets/img/portfolio/TEI.jpg",
    link: "https://doi.org/10.1145/3731459.3773320",
    linkText: "ACM TEI 2026 paper",
    description: "I worked with digital artists with upper limb motor impairments to explore how pen gestures could support their creative workflows. I developed a flexible 3D-printed stylus sleeve with capacitive and inertial sensors to capture finger and pen movements. In co-design sessions, we investigated how physical comfort, gesture recognition and the effort of remembering gestures affected creative flow.",
    resources: [
      {"label":"Watch the demonstration","href":"https://www.youtube.com/watch?v=_npEp0rxVqc"}
    ]
  },
  {
    id: "portfolio-5",
    title: "roboVR — Mixed Reality for Blind and Low Vision Students",
    tags: ["robotics","accessibility"],
    thumbnail: "assets/img/portfolio/thumbs/roboVR-thumb.jpg",
    image: "assets/img/portfolio/roboVR-poster-jpg.jpg",
    link: "https://youtu.be/3Qci7ibDUmo",
    linkText: "Watch roboVR",
    description: "I collaborated on a mixed reality simulation to explore how blind and low vision people could practise navigating unfamiliar spaces. We used OptiTrack cameras to track mobile robots built around ESP32 microcontrollers and streamed their positions into Unity. This let us simulate moving obstacles in places such as streets and metro stations.",
    resources: [
      {"label":"Graphics Interface 2023 poster","href":"https://cil.csit.carleton.ca/b/wp-content/uploads/2023/09/roboVR-poster-GI23-v4.pdf"},
      {"label":"Project notes","href":"https://crystalline-watchmaker-2c3.notion.site/VR-x-Robotics-7250ce98e0a648a38ba835e766e56b52?pvs=4"}
    ]
  },
  {
    id: "portfolio-4",
    title: "Swarmesh — Swarm Robotics",
    tags: ["robotics","Pcomp"],
    thumbnail: "assets/img/portfolio/thumbs/swarmesh.jpg",
    image: "assets/img/portfolio/swarmesh.jpg",
    link: "https://youtu.be/I7t3BeKucWY",
    linkText: "Watch the robots",
    description: "At NYU Shanghai, I developed Swarmesh to study how small mobile robots communicate and coordinate their movements. In one demonstration, a group of robots spells out “NYU”. I documented the mechanical design, electronics and embedded programming so other researchers and educators could follow our design decisions and build on the platform.",
    resources: [
      {"label":"Research paper","href":"https://github.com/todocono/swarmesh/blob/master/DOC/Paper/SWARM_2019_paper.pdf"},
      {"label":"GitHub repository","href":"https://github.com/todocono/swarmesh"},
      {"label":"Hackaday build log","href":"https://hackaday.io/project/165119-swarmesh-nyu-shanghai"}
    ]
  },
  {
    id: "portfolio-2",
    title: "Kreator’s Kit — Physical Computing for Young Learners",
    tags: ["Pcomp","teaching","robotics"],
    thumbnail: "https://cdn.hackaday.io/images/5483351535480768267.JPG",
    image: "https://cdn.hackaday.io/images/5483351535480768267.JPG",
    link: "https://hackaday.io/project/160689-kreators-kit",
    linkText: "Hackaday project and build logs",
    description: "While teaching summer camps at Koding Kreators, we wanted students to spend more time experimenting with their ideas and less time setting up hardware. Drawing on my experience with Multiplo and Plobot, I co-designed an Arduino-compatible board for young learners. We developed firmware examples and a Scratch extension so students could explore electronics and robotics at different levels of programming experience."
  },
  {
    id: "portfolio-1",
    title: "Plobot — Learning to Code Through Play",
    tags: ["robotics","teaching","startup","Pcomp"],
    thumbnail: "assets/img/portfolio/thumbs/plobot.jpg",
    image: "assets/img/portfolio/plobot.jpeg",
    link: "https://www.kickstarter.com/projects/1365116576/plobot-a-robot-coding-companion",
    linkText: "Kickstarter campaign",
    description: "How can children learn programming before they can read? I co-designed Plobot, a screen-free robot that children as young as four can program by tapping physical cards on its head. I worked on the robot, its tangible programming language and the accompanying activities. Teaching in four international schools in Shanghai gave me a chance to explore how children learn to sequence instructions through storytelling and play.",
    resources: [
      {"label":"GitHub repository","href":"https://github.com/todocono/plobot"},
      {"label":"Firmware","href":"https://github.com/todocono/plobot-soft"},
      {"label":"Electronics and PCB","href":"https://github.com/todocono/plobot-PCB"},
      {"label":"Industrial design","href":"https://github.com/todocono/Plobot-ID"}
    ]
  },
  {
    id: "portfolio-0",
    title: "Multiplo — Open-Source Modular Robotics",
    tags: ["robotics","teaching","startup","Pcomp"],
    thumbnail: "assets/img/portfolio/thumbs/multiplo-thumb.jpg",
    image: "assets/img/portfolio/multiplo.jpg",
    link: "https://www.kickstarter.com/projects/1689254125/multiplo-create-your-own-robot",
    linkText: "Kickstarter campaign",
    description: "I co-created Multiplo so students, educators and makers could design, build and modify their own robots. We combined Arduino-based electronics with modular mechanical parts and published the design files, schematics and software. The project received support from Argentina’s Ministry of Education and an international community of Kickstarter backers.",
    resources: [
      {"label":"GitHub repositories","href":"https://github.com/multiplo"},
      {"label":"Mechanical design","href":"https://github.com/multiplo/mechanics"},
      {"label":"Electronics","href":"https://github.com/multiplo/electronics"},
      {"label":"Software","href":"https://github.com/multiplo/soft"},
      {"label":"Documentation","href":"https://github.com/multiplo/doc"}
    ]
  },
  {
    id: "portfolio-3",
    title: "MakerTV series",
    tags: ["teaching"],
    thumbnail: "assets/img/portfolio/thumbs/cctv.jpg",
    image: "assets/img/portfolio/cctv.jpg",
    link: "https://www.youtube.com/watch?v=xCagvFXqHOY",
    linkText: "Link to Youtube Videos",
    description: "Back in 2014, Shanghai TV featured in their creative spot the platform Multiplo. I also recorded a series of tutorials to explain how to use it to prototype robotics quickly. Beware: it's mostly in Chinese, and I am so nervous that I can barely make sense of myself."
  },
  {
    id: "portfolio-6",
    title: "Perspective: a VR experience about accessibility",
    tags: ["accessibility"],
    thumbnail: "assets/img/portfolio/thumbs/perspective-thumb.jpg",
    image: "assets/img/portfolio/perspective.jpg",
    link: "https://hackaday.io/project/183459-perspective-a-vr-experience-about-empathy",
    linkText: "Project Link",
    description: "Perspective is an experience to raise awareness and stimulate reflection. As we perceive a day in the life of a person with disabilities, we become aware of the world in a whole new way. We rely on our other senses to help communicate with the world around us.<br>The VR experience is a scenario from the life of Haibin, from his place of work, a blind massage shop. 360 video is taken at 2 locations: 1) greeting a customer at the reception desk and 2) providing a massage to a customer. Both are taken from Haibin’s point of view."
  },
  {
    id: "portfolio-7",
    title: "More accessible computers",
    tags: ["accessibility", "Pcomp"],
    thumbnail: "assets/img/portfolio/thumbs/accessible-thumb.jpg",
    image: "assets/img/portfolio/accessible.jpeg",
    link: "https://ima.shanghai.nyu.edu/projects/faculty-research/making-computers-more-accessible",
    linkText: "Project Link",
    description: "This project investigates the experiences of people with motor impairments with computers and highlight the importance of providing a wider variety of customizable assistive technology offerings. We co-designed solutions with people benefitting from solutions to make their computer interfaces more accessible.<br>The goal of this project was to contribute to the nascent literature that investigates ways to improve the ways that people with mobility impairments can become more productive with their computers. We also researched how the design of the co-design activities can elicit meaningful dialogue and empathy and how incorporating the Jacdac platform can support brainstorming between researchers, designers, and people with motor impairments. The findings of this project were published at the 25th Conference on Computers and Accessibility (ASSETS '23)."
  },
  {
    id: "portfolio-8",
    title: "Koding Kreators",
    tags: ["teaching", "startups"],
    thumbnail: "assets/img/portfolio/thumbs/3dprint.png",
    image: "assets/img/portfolio/3dprint.jpg",
    link: "https://www.youtube.com/watch?v=S2hGLG0Bs_c",
    linkText: "Watch promo video",
    description: "Koding Kreators was a startup focused on STEAM education. I developed content for an immersive STEAM learning experience for children ages 5 to 15. Our camp programs focused on art and technology scaled up to a team of 15 teachers with hundreds of students per summer. We ran activities and workshops that combined coding, robotics, and creative arts to inspire the next generation of makers."
  },
  {
    id: "portfolio-9",
    title: "XAC-pack: a wheelchair interface for Xbox",
    tags: ["accessibility"],
    thumbnail: "assets/img/portfolio/thumbs/XAC.jpg",
    image: "assets/img/portfolio/XAC.jpg",
    link: "https://github.com/todocono/XAC-PACK",
    linkText: "Check out the Github Repo",
    description: "Pack for Xbox Adaptive Controller (XAC), to allow Bluetooth wheelchair controllers to play with XBOX. This project was developed for the Children's Hospital Eastern Ontario (CHEO) by volunteers at TETRA SOCIETY. I was in charge of the third iteration of hardware and software, collaborating with occupational therapists, people with disabilities, and XBOX experts. <a href=\"https://github.com/todocono/XAC-PACK\">Repo here</a>"
  },
  {
    id: "portfolio-12",
    title: "Interface Lab",
    tags: ["teaching"],
    thumbnail: "assets/img/portfolio/interface-lab.jpg",
    image: "assets/img/portfolio/interface-lab.jpg",
    link: "https://medium.com/interface-lab/all?topic=tutorial",
    linkText: "Read Online Tutorials",
    description: "A class co-taught with Christian Grewell in 2022 for the Low Residency program for NYU. We explored the intersection of physical and digital interfaces. I designed a series of tutorials to connect Arduino to Unity, using both Serial and wireless communication. <a href='../pdf/InterfaceLab_Syllabus.pdf'>Syllabus here</a>."
  },
  {
    id: "portfolio-13",
    title: "AnyAdapter",
    tags: ["accessibility", "Pcomp"],
    thumbnail: "assets/img/portfolio/anyadapter.png",
    image: "assets/img/portfolio/anyadapter.png",
    link: "assets/pdf/AnyAdapter.pdf",
    linkText: "Read the Paper",
    description: "We worked with students from my class Creating Assistive Technology For many wheelchair users, the need to operate their chair directly conflicts with using a smartphone for critical tasks like navigation and communication. Existing commercial solutions are often unsuitable, leaving a significant accessibility gap. In this article, we describe how we collaboratively designed a custom accessory to solve this need. Our team consisted of engineers, designers, and a wheelchair user. We engaged in an iterative prototyping process, following clear design principles, and utilizing emergent technologies such as 3D printing and physical computing. The result is the AnyAdapter, a motorized, open-source accessory that allows a user to mount and precisely position a smartphone with minimal physical effort."
  },
  {
    id: "portfolio-14",
    title: "Robotics Course",
    tags: ["teaching", "robotics"],
    thumbnail: "https://lh3.googleusercontent.com/pw/AP1GczMnpNMuvRU7F3CfOwM0acOZHgfWRH8TuZ8smhFUFkGUuQYCYOcu5T3ERa9rVHvv295tm3rIbNnOtafst8_51Eb9M8D7X0EEcGozfff0MLDZScgSqLVV4pZWK28HKPViwb4fMR6dh7RrxlHQk0WghBRxUg=w1054-h1404-s-no-gm?authuser=0",
    image: "https://lh3.googleusercontent.com/pw/AP1GczMnpNMuvRU7F3CfOwM0acOZHgfWRH8TuZ8smhFUFkGUuQYCYOcu5T3ERa9rVHvv295tm3rIbNnOtafst8_51Eb9M8D7X0EEcGozfff0MLDZScgSqLVV4pZWK28HKPViwb4fMR6dh7RrxlHQk0WghBRxUg=w1054-h1404-s-no-gm?authuser=0",
    link: "http://rodolfocossovich.com/robot-course/",
    linkText: "View Course",
    description: "A detailed curriculum created for teenagers to explore the fundamentals of robotics through hands-on activities, covering electronics, mechanics, and coding."
  },
  {
    id: "portfolio-15",
    title: "bot5",
    tags: ["robotics", "coding"],
    thumbnail: "assets/img/portfolio/bot5.png",
    image: "assets/img/portfolio/bot5.png",
    link: "https://github.com/todocono/bot5",
    linkText: "View on GitHub",
    description: "An innovative approach to teaching robotics using JavaScript, P5.js, and ML5.js. It simplifies the bridge between web technologies and physical hardware."
  },
  {
    id: "portfolio-16",
    title: "The Perfect Robot",
    tags: ["art", "robotics"],
    thumbnail: "assets/img/portfolio/perfectRobot.png",
    image: "assets/img/portfolio/perfectRobot.png",
    link: "https://youtu.be/8DQRyci-9YU",
    linkText: "Watch Thesis Video",
    description: "My MFA thesis project from 2020, exploring the philosophical and aesthetic boundaries of robotic agency and the concept of \"perfection\" in machines."
  },
  {
    id: "portfolio-17",
    title: "Mad Science robot program",
    tags: ["teaching", "robotics"],
    thumbnail: "assets/img/portfolio/madScience-2.png",
    image: "assets/img/portfolio/madScience-2.png",
    link: "https://youtube.com/shorts/RuToT-ROdMg",
    linkText: "Watch Short",
    description: "Engaging educational programs designed for children to experience the wonders of science and robotics through interactive demonstrations."
  },
  {
    id: "portfolio-18",
    title: "Robotario",
    tags: ["robotics", "research"],
    thumbnail: "assets/img/portfolio/robotario2.png",
    image: "assets/img/portfolio/robotario2.png",
    link: "https://youtu.be/c957UJpnLr0",
    linkText: "Watch Video",
    description: "An interactive installation exhibited at the West Bund Museum, experimenting with robotic interactions and swarm behaviors, presented at ICSRA 2020."
  },
  {
    id: "portfolio-19",
    title: "Introduction to Robotics",
    tags: ["teaching", "robotics"],
    thumbnail: "assets/img/portfolio/intro-robo.png",
    image: "assets/img/portfolio/intro-robo.png",
    link: "https://youtu.be/n_9sLtCdOjw",
    linkText: "Watch Video",
    description: "A comprehensive introduction to the world of robotics, covering basic concepts, history, and the future of automated systems."
  }
];
