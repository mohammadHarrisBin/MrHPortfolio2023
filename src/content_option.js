const logotext = "MrH";
const meta = {
    title: "Mohammad Harris",
    description: "Mohammad Harris builds web apps and AI tools. Portfolio, projects and contact.",
};

const introdata = {
    title: "I’m Mohammad Harris",
    animated: {
        first: "I build web apps",
        second: "I build AI tools",
        third: "I ship side projects",
    },
    description: "Web Developer & Builder · Singapore",
    your_img_url: "https://images.unsplash.com/photo-1514790193030-c89d266d5a9d?auto=format&fit=crop&w=1600&q=70",
};

const dataabout = {
    title: "Introduction",
    aboutme: "As a highly self-motivated 2nd-year student, I am enthusiastic about gaining practical experience within the Information Technology sector. I am actively seeking an internship position where I can leverage my programming and web development skills, which include proficiency in HTML, CSS, JavaScript, Python, React, React-Native, Firebase, MySQL, and Java. My aim is to not only enhance my own skills and knowledge but also make a valuable contribution to the organization I work with.",
};
const worktimeline = [{
        jobtitle: "Acceset, Intern",
        where: "Singapore",
        date: "2022",
    },
 
];

const skills = [{
        name: "HTML, CSS, Javascript",
        value: 60,
    },
    {
        name: "Javascript Framework - React",
        value: 50,
    },
    {
        name: "Firebase Integration",
        value:90
    },
    {
        name: "Django and Flask",
        value: 30,
    },
    {
        name: "Programming Fundamentals (Python & JAVA)",
        value: 40,
    },
    {
        name: "MySQL",
        value: 40,
    },
    {
        name: "Wordpress Development",
        value: 20
    }
];

const services = [{
        title: "Web Development",
        description: "Create and develop frontend with Javascript framework - React or 3rd party firebase backend infrastructure integration or Backend framworks such as Django and flask towards a running website.",
    },
    {
        title: "Mobile Development",
        description: "Create and develop mobile web apps using React-Native and backend integration API is any",
    },
    {
        title: "Database design",
        description: "MySQL database design infrastructure for the backend",
    },
];

const asset = (name) => `${process.env.PUBLIC_URL}/portfolio/${name}`;

const dataportfolio = [
    {
        img: asset("excid.jpg"),
        title: "Excid",
        description: "Project management app with tasks, teams and messaging. Built with React, Firebase and MySQL.",
        link: "https://excid-main-platform-5igw0nhqx-mohammad-harris.vercel.app/home",
        tags: ["React", "Firebase"],
    },
    {
        img: asset("makan-agent.jpg"),
        title: "MakanAgent SG",
        description: "Chat your craving and get Singapore dining picks from Qloo Taste AI. Runs with no key in demo mode.",
        link: "https://mohammadharrisbin.github.io/makan-agent/",
        tags: ["Vanilla JS", "Qloo API"],
    },
    {
        img: asset("hawkerlens.jpg"),
        title: "HawkerLens SG",
        description: "Hawker food nutrition with calories, macros, allergens and a healthier swap for each dish. Works offline.",
        link: "https://mohammadharrisbin.github.io/hawkerlens-sg/",
        tags: ["Vanilla JS", "Offline"],
    },
    {
        img: asset("akira.jpg"),
        title: "Akira AI",
        description: "AI chat assistant landing page and chat workspace with history, themes and suggested tasks. Demo reply mode works with no key; one-click deploy in the repo.",
        link: "https://github.com/mohammadHarrisBin/nextjs",
        tags: ["Next.js", "Anthropic"],
    },
    {
        img: asset("bose.jpg"),
        title: "Bose Landing Page",
        description: "React landing page built from a Figma community design, with a colour picker that swaps the black and silver models.",
        link: "https://mohammadharrisbin.github.io/FigmaBuild1_Bose/",
        tags: ["React", "Figma"],
    },
    {
        img: asset("padlock.jpg"),
        title: "PadLock",
        description: "Plain React password keeper to save, search and load credentials. Data stays in the browser.",
        link: "https://mohammadharrisbin.github.io/PasswordKeeper-React/",
        tags: ["React"],
    },
    {
        img: asset("pokemon.jpg"),
        title: "Pokemon App",
        description: "Pokemon explorer that pulls names, sprites, weight and height from the PokeAPI.",
        link: "https://pokemonapp.pages.dev/",
        tags: ["React", "PokeAPI"],
    },
];

const contactConfig = {
    YOUR_EMAIL: "22044242@myrp.edu.sg",
    YOUR_FONE: "(65) 88338676",
    // description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vehicula eu nunc et sollicitudin. Cras pulvinar, nisi at imperdiet pharetra. ",
    // creat an emailjs.com account 
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com/mohammadHarrisBin",
    // facebook: "https://facebook.com",
    linkedin: "https://www.linkedin.com/in/mohammad-harris-8a66641bb/",
    // twitter: "https://twitter.com",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};