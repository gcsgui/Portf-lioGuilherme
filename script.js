const translations = {
    pt: {
        hero: "Engenharia de dados e automação de processos. Transformando fluxos complexos em arquiteturas escaláveis.",
        titleProjects: "// Projetos_Selecionados",
        projects: [
            {
                title: "Pipeline de Dados",
                tech: "PySpark / dbt",
                desc: "Desenvolvimento de pipeline de dados utilizando PySpark, Databricks e dbt, permitindo processamento e transformação eficiente dos dados para análises.",
                img: "projeto1.jpg"
            },
            {
                title: "Automação",
                tech: "Python / Selenium / Pandas",
                desc: "Automatização de tarefas repetitivas utilizando Python, Selenium e Pandas, resultando em aumento de eficiência e redução de erros manuais.",
                img: "projeto2.jpg"
            },
            {
                title: "Orquestração",
                tech: "Prefect",
                desc: "Implementação de orquestração de workflows utilizando Prefect, garantindo a execução coordenada e monitoramento eficiente dos processos de dados.",
                img: "projeto3.jpg"
            },
            {
                title: "BI",
                tech: "Power BI",
                desc: "Criação de dashboards interativos e relatórios utilizando Power BI, facilitando a visualização e análise de dados para tomada de decisões estratégicas.",
                img: "projeto4.jpg"
            }
        ]
    },
    en: {
        hero: "Data engineering and process automation. Transforming complex flows into scalable architectures.",
        titleProjects: "// Selected_Projects",
        projects: [
            {
                title: "Data Pipeline",
                tech: "PySpark / dbt / Databricks",
                desc: "Designed and implemented a data pipeline using PySpark, Databricks and dbt, enabling efficient data processing and transformation for analytics.",
                img: "projeto1.jpg"
            },
            {
                title: "Automation",
                tech: "Python / Selenium / Pandas",
                desc: "Automated repetitive tasks using Python, Selenium, and Pandas, resulting in increased efficiency and reduced manual errors.",
                img: "projeto2.jpg"
            },
            {
                title: "Orquestration",
                tech: "Prefect",
                desc: "Implemented workflow orchestration using Prefect, ensuring coordinated execution and efficient monitoring of data processes.",
                img: "projeto3.jpg"
            },
            {
                title: "BI",
                tech: "Power BI",
                desc: "Created interactive dashboards and reports using Power BI, facilitating data visualization and analysis for strategic decision-making.",
                img: "projeto4.jpg"
            }
        ]
    }
};

let currentLang = 'pt';

function setLanguage(lang) {
    currentLang = lang;
    document.getElementById('hero-desc').innerText = translations[lang].hero;
    document.getElementById('title-projects').innerText = translations[lang].titleProjects;
    
    document.getElementById('btn-pt').className = lang === 'pt' ? 'px-2 py-1 bg-black text-white' : 'px-2 py-1 hover:bg-gray-100';
    document.getElementById('btn-en').className = lang === 'en' ? 'px-2 py-1 bg-black text-white' : 'px-2 py-1 hover:bg-gray-100';

    renderProjects(lang);
}

// Atualize sua função renderProjects para incluir o onclick na imagem
function renderProjects(lang) {
    const container = document.getElementById('projects-container');
    container.innerHTML = translations[lang].projects.map((p, index) => `
        <div class="reveal group project-card p-4">
            <div class="aspect-video bg-[#161620] overflow-hidden relative mb-6 border border-gray-100 flex items-center justify-center cursor-zoom-in" 
                 onclick="openModal('${p.img}')">
                <img src="${p.img}" alt="${p.title}" 
                    class="w-full h-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700">
                <div class="absolute top-2 left-2 mono text-[9px] bg-white px-2 py-1 border border-black/5">PRJ_0${index + 1}</div>
                <div class="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-white bg-black/50 px-2 py-1">CLIQUE PARA AMPLIAR</div>
            </div>
            <div class="flex justify-between items-start mb-3">
                <h4 class="text-xl font-bold uppercase tracking-tighter">${p.title}</h4>
                <span class="mono text-[9px] bg-gray-100 px-2 py-0.5 text-gray-500 font-bold uppercase">${p.tech}</span>
            </div>
            <p class="text-gray-600 text-xs leading-relaxed italic border-l-2 border-gray-100 pl-3">${translations[lang].projects[index].desc || ""}</p>
        </div>
    `).join('');
}

// Funções para controlar o Modal
function openModal(imgSrc) {
    const modal = document.getElementById('modal-overlay');
    const modalImg = document.getElementById('modal-img');
    modalImg.src = imgSrc;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10); // Trigger para animação
    document.body.style.overflow = 'hidden'; // Trava o scroll da página
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Libera o scroll
    }, 300);
}

// Typewriter Effect
const text = "Power BI Developer & Analytics Engineer.";
let i = 0;
function typeEffect() {
    if (i < text.length) {
        document.getElementById('typewriter').innerHTML += text.charAt(i);
        i++; setTimeout(typeEffect, 100);
    }
}

// Scroll Progress
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};

document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    setLanguage('pt');
    ScrollReveal().reveal('.reveal', { delay: 200, distance: '20px', duration: 800 });
});