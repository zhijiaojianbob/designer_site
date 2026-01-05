// Work Detail Page JavaScript

// Works Data
const worksData = {
    1: {
        id: 1,
        title: "Mobile App Interface Design",
        category: "UI/UX Design",
        image: "https://picsum.photos/id/106/1200/800",
        overview: "This is a mobile app interface design project for a health management application, aiming to help users better manage their health lives. The app includes core functions such as diet tracking, exercise monitoring, and sleep analysis. Through a clean and intuitive interface design, users can easily keep track of their health status.",
        idea: "During the design process, we first conducted user research to understand the needs and usage habits of target users. Based on the research results, we established a user-centered design philosophy, adopting a clean and clear interface layout and intuitive interaction methods to allow users to quickly get started.",
        process: "The project adopted an iterative design process, from initial concept design to final interface implementation, undergoing multiple rounds of user testing and optimization. During the design process, we used Figma for interface design and prototype creation, working closely with the development team to ensure the design plan could be perfectly implemented.",
        type: "Mobile App Design",
        client: "Health Tech Co., Ltd.",
        time: "March 2023 - May 2023",
        team: "3 people (UI Designer, UX Designer, Product Manager)",
        tools: "Figma, Sketch, Adobe XD"
    },
    2: {
        id: 2,
        title: "Brand Visual Identity System",
        category: "Brand Identity",
        image: "https://picsum.photos/id/119/1200/800",
        overview: "A complete brand identity system designed for a startup tech company, including logo design, color system, font specifications, and application scenarios. The brand is positioned as young, innovative, and professional, aiming to convey the company's core values through visual design.",
        idea: "In the logo design, we used simple geometric shapes combined with the company name's initials to create a unique and easily recognizable brand identity. For colors, we chose blue as the main color, symbolizing technology and trust, paired with orange as an accent color to add vitality and innovation.",
        process: "During the design process, we conducted multiple communications with the client to understand the company's development vision and target audience. Through brainstorming and sketching, we generated multiple design directions and ultimately determined the solution that best met the client's needs.",
        type: "Brand Design",
        client: "Tech Startup Company",
        time: "January 2023 - March 2023",
        team: "2 people (Brand Designer, Visual Designer)",
        tools: "Adobe Illustrator, Photoshop, InDesign"
    },
    3: {
        id: 3,
        title: "Website Design",
        category: "Web Design",
        image: "https://picsum.photos/id/145/1200/800",
        overview: "A responsive official website designed for an e-commerce company, including homepage, product listing page, product detail page, shopping cart, and other core pages. The design style is modern and minimalist, focusing on user experience and conversion rate optimization.",
        idea: "During the design process, we focused on the user's shopping journey, reducing purchase barriers through optimized page layout and interaction design. At the same time, we adopted responsive design to ensure the website provides a good browsing experience on different devices.",
        process: "The project adopted agile development methods, working closely with the development team to ensure the design plan could be smoothly implemented. Through user testing and data analysis, we continuously optimized the website design to improve user satisfaction and conversion rates.",
        type: "Website Design",
        client: "E-commerce Co., Ltd.",
        time: "October 2022 - January 2023",
        team: "4 people (UI Designer, UX Designer, Frontend Developer, Backend Developer)",
        tools: "Figma, Adobe XD, Sketch"
    },
    4: {
        id: 4,
        title: "Packaging Design",
        category: "Packaging Design",
        image: "https://picsum.photos/id/156/1200/800",
        overview: "Eco-friendly packaging designed for an organic food product, using recyclable materials combined with a minimalist design style to highlight the product's natural and healthy attributes. The packaging design not only focuses on visual effects but also considers practicality and sustainability.",
        idea: "In the design, we used natural colors and textures paired with concise text information to allow consumers to quickly understand the product's features. At the same time, we optimized the packaging structure design, reducing material usage and improving packaging recyclability.",
        process: "During the design process, we worked closely with the client and suppliers to ensure the packaging design met production processes and environmental requirements. Through sample testing and user feedback, we continuously improved the design plan, ultimately achieving packaging that is both beautiful and practical.",
        type: "Packaging Design",
        client: "Organic Food Company",
        time: "July 2022 - September 2022",
        team: "2 people (Packaging Designer, Graphic Designer)",
        tools: "Adobe Illustrator, Photoshop, 3D Modeling Software"
    },
    5: {
        id: 5,
        title: "Illustration Design",
        category: "Illustration",
        image: "https://picsum.photos/id/160/1200/800",
        overview: "A series of illustrations created for a children's book, telling a story about friendship and adventure in a vivid and interesting style. The illustration design focuses on the use of details and colors, aiming to attract children's attention and stimulate their imagination.",
        idea: "In the illustration creation, we used bright colors and simple lines to create cute characters and scenes. At the same time, we focused on storytelling and emotional expression to allow the illustrations to better convey the story's themes and emotions.",
        process: "During the creation process, we worked closely with the author and editor to understand the story's plot and character characteristics. Through sketching and color testing, we continuously improved the illustration style, ultimately creating illustration works that meet children's aesthetic preferences.",
        type: "Illustration Design",
        client: "Children's Publishing House",
        time: "April 2022 - June 2022",
        team: "1 person (Illustrator)",
        tools: "Procreate, Adobe Illustrator, Photoshop"
    },
    6: {
        id: 6,
        title: "Interactive Prototype Design",
        category: "Interaction Design",
        image: "https://picsum.photos/id/175/1200/800",
        overview: "An interactive prototype designed for a complex e-commerce platform, including user registration, product search, shopping cart, checkout, and other processes. The prototype design aims to verify the feasibility of the design plan and discover potential user experience issues.",
        idea: "During the design process, we used user flowcharts and wireframes for preliminary planning, clarifying user operation paths and interface layouts. Then, we used prototyping tools to create interactive prototypes, simulating users' real usage scenarios.",
        process: "Through user testing and feedback, we continuously optimized the prototype design, improving interface layouts and interaction methods. The final prototype design provided clear guidance for the development team, ensuring the user experience quality of the final product.",
        type: "Interaction Design",
        client: "E-commerce Platform Company",
        time: "January 2022 - March 2022",
        team: "3 people (UX Designer, UI Designer, Product Manager)",
        tools: "Figma, Axure RP, Adobe XD"
    }
};

// 获取URL参数
function getUrlParams() {
    const params = {};
    const urlParams = new URLSearchParams(window.location.search);
    for (const [key, value] of urlParams.entries()) {
        params[key] = value;
    }
    return params;
}

// 更新作品详情
function updateWorkDetail(workId) {
    const work = worksData[workId];
    if (!work) {
        console.error('作品不存在');
        return;
    }
    
    // 更新页面元素
    document.getElementById('work-title').textContent = work.title;
    document.getElementById('work-category').textContent = work.category;
    document.getElementById('work-image').src = work.image;
    document.getElementById('work-image').alt = work.title;
    document.getElementById('work-overview').textContent = work.overview;
    document.getElementById('work-idea').textContent = work.idea;
    document.getElementById('work-process').textContent = work.process;
    document.getElementById('work-type').textContent = work.type;
    document.getElementById('work-client').textContent = work.client;
    document.getElementById('work-time').textContent = work.time;
    document.getElementById('work-team').textContent = work.team;
    document.getElementById('work-tools').textContent = work.tools;
    
    // Update page title
    document.title = `${work.title} - Designer Portfolio`;
}

// 作品详情页动画
function animateWorkDetail() {
    gsap.from('.work-detail-title', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.2
    });
    
    gsap.from('.work-detail-category', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.4
    });
    
    gsap.from('.work-detail-image', {
        duration: 1.2,
        y: 50,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.6
    });
    
    gsap.from('.work-detail-description', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.8
    });
    
    gsap.from('.work-detail-info', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 1
    });
}

// 页面初始化
document.addEventListener('DOMContentLoaded', () => {
    // 获取URL参数
    const params = getUrlParams();
    const workId = params.id || '1';
    
    // 更新作品详情
    updateWorkDetail(workId);
    
    // 添加入场动画
    animateWorkDetail();
});