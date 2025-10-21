// Dados das motocicletas
const motorcycles = [
  {
    id: "bike1",
    name: "150 vermelha",
    brand: "CG Honda",
    year: "2007",
    engine: "150cc",
    description: "Clássica e confiável, perfeita para o dia a dia.",
    image: "../src/img/150-vermelha-2(1)(1).png",
    biography:
      "A CG 150 vermelha é uma motocicleta que adquirir em 2022 e desde então ela foi minha fiel companheira em todas as jornadas até 2024. Com seu motor de 150cc, ela oferece uma performance confiável e econômica, ideal para o uso diário na cidade. A cor vermelha vibrante não só chama atenção, mas também reflete minha paixão por motocicletas. Ao longo dos anos, essa moto me proporcionou inúmeras aventuras e memórias inesquecíveis.",
    galleryImages: [
      
    ],
    videoUrl: "../src/video/150-vermelha.mp4",
  },

  {
    id: "bike2",
    name: "160 Start",
    brand: "Start Honda",
    year: "2016/2017",
    engine: "160cc",
    description: "Naked Design agressivo e performance excepcional.",
    image: "../src/img/160-start-1.jpeg",
    biography:
      "A Start 160 é uma naked que combina design agressivo com performance excepcional. Comprei essa moto em 2024 e desde então ela foi minha companheira fiel em diversas aventuras urbanas e estradeiras até 2025. O motor de 160cc oferece uma resposta rápida e ágil, perfeita para o trânsito da cidade, enquanto o visual robusto chama atenção por onde passa.",
    galleryImages: [
      
    ],
    videoUrl: "../src/video/160-start.mp4",
  },

  {
    id: "bike3",
    name: "Titan 150",
    brand: "Titan Honda",
    year: "2010",
    engine: "150cc",
    description: "Tricilíndrica versátil com performance emocionante e design moderno.",
    image: "../src/img/150-preta-2.jpeg",
    biography:
      "A Titan 150 é uma motocicleta que adquirir em 2025 e desde então tem sido minha fiel companheira em todas as jornadas. Com seu motor de 150cc, ela oferece uma performance confiável e econômica, ideal para o uso diário na cidade. A cor preta elegante não só chama atenção, mas também reflete minha paixão por motocicletas. Ao longo dos anos, essa moto me proporcionou inúmeras aventuras e memórias inesquecíveis.",
    galleryImages: [

    ],
    videoUrl: "../src/video/150-preta.mp4",
  },


]

// Estado da aplicação
let activeTab = motorcycles[0].id

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  renderTabs()
  renderTabsContent()
  updateBikeCount()
  setupIntersectionObservers()
})

// Renderizar abas de navegação
function renderTabs() {
  const tabsList = document.getElementById("tabsList")

  motorcycles.forEach((bike, index) => {
    const button = document.createElement("button")
    button.className = `tab-trigger ${bike.id === activeTab ? "active" : ""}`
    button.style.animationDelay = `${index * 0.1}s`
    button.setAttribute("data-bike-id", bike.id)
    button.innerHTML = `
      <span class="brand">${bike.brand}</span>
      <span class="model">${bike.name}</span>
    `

    button.addEventListener("click", () => switchTab(bike.id))
    tabsList.appendChild(button)
  })
}



// Renderizar conteúdo das abas
function renderTabsContent() {
  const tabsContent = document.getElementById("tabsContent")

  motorcycles.forEach((bike) => {
    const content = document.createElement("div")
    content.className = `tab-content ${bike.id === activeTab ? "active" : ""}`
    content.setAttribute("data-bike-id", bike.id)

    content.innerHTML = `
      <div class="bike-card">
        <div class="bike-grid">
          <!-- Imagem -->
          <div class="bike-image-wrapper">
            <div class="bike-image-overlay"></div>
            <img src="${bike.image}" alt="${bike.brand} ${bike.name}" class="bike-image">
            <div class="bike-image-line-top"></div>
            <div class="bike-image-line-bottom"></div>
          </div>

          <!-- Informações -->
          <div class="bike-info">
            <div class="bike-info-line"></div>
            <span class="bike-badge">${bike.year}</span>
            <h2 class="bike-brand">${bike.brand}</h2>
            <h3 class="bike-name">${bike.name}</h3>
            
            <div class="bike-engine">
              <div class="bike-engine-line bike-engine-line-left"></div>
              <span class="bike-engine-text">${bike.engine}</span>
              <div class="bike-engine-line bike-engine-line-right"></div>
            </div>
            
            <p class="bike-description">${bike.description}</p>
            
            <div class="bike-specs">
              <div class="bike-spec">
                <div class="bike-spec-label">Ano</div>
                <div class="bike-spec-value">${bike.year}</div>
              </div>
              <div class="bike-spec">
                <div class="bike-spec-label">Motor</div>
                <div class="bike-spec-value">${bike.engine}</div>
              </div>
              <div class="bike-spec">
                <div class="bike-spec-label">Marca</div>
                <div class="bike-spec-value">${bike.brand}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Biography Section -->
        <div class="bike-biography">
          <div class="section-title">
            <div class="section-title-line section-title-line-left"></div>
            <h3>Minha História</h3>
            <div class="section-title-line section-title-line-right"></div>
          </div>
          <p class="biography-text">${bike.biography}</p>
        </div>

        <!-- Gallery Section -->
        <div class="bike-gallery">
          <div class="section-title">
            <div class="section-title-line section-title-line-left"></div>
            <h3>Galeria</h3>
            <div class="section-title-line section-title-line-right"></div>
          </div>

          <!-- Video Player -->
          <div class="video-wrapper" data-video-id="${bike.id}">
            <video class="video-player" loop muted playsinline data-src="${bike.videoUrl}">
              <source src="${bike.videoUrl}" type="video/mp4">
            </video>
            <div class="video-line-top"></div>
            <div class="video-line-bottom"></div>
          </div>

          <!-- Gallery Images -->
          <div class="gallery-grid">
            ${bike.galleryImages
              .map(
                (image, index) => `
              <div class="gallery-item" style="animation-delay: ${0.5 + index * 0.1}s">
                <img src="${image}" alt="${bike.brand} ${bike.name} - Imagem ${index + 1}" class="gallery-image">
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    `

    tabsContent.appendChild(content)
  })
}

// Trocar aba ativa
function switchTab(bikeId) {
  activeTab = bikeId

  // Atualizar botões
  document.querySelectorAll(".tab-trigger").forEach((button) => {
    if (button.getAttribute("data-bike-id") === bikeId) {
      button.classList.add("active")
    } else {
      button.classList.remove("active")
    }
  })

  // Atualizar conteúdo
  document.querySelectorAll(".tab-content").forEach((content) => {
    if (content.getAttribute("data-bike-id") === bikeId) {
      content.classList.add("active")
    } else {
      content.classList.remove("active")
    }
  })

  // Reiniciar observers para o novo conteúdo
  setupIntersectionObservers()
}

// Configurar Intersection Observers para vídeos e galeria
function setupIntersectionObservers() {
  // Observer para vídeos (autoplay on scroll)
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector(".video-player")
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
          video.play().catch((err) => console.log("Autoplay prevented:", err))
        } else {
          entry.target.classList.remove("visible")
          video.pause()
        }
      })
    },
    { threshold: 0.5 },
  )

  // Observer para itens da galeria
  const galleryObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
        }
      })
    },
    { threshold: 0.1 },
  )

  // Observar vídeos ativos
  document.querySelectorAll(".tab-content.active .video-wrapper").forEach((wrapper) => {
    videoObserver.observe(wrapper)
  })

  // Observar itens da galeria ativos
  document.querySelectorAll(".tab-content.active .gallery-item").forEach((item) => {
    galleryObserver.observe(item)
  })
}

// Atualizar contador de motos
function updateBikeCount() {
  document.getElementById("bikeCount").textContent = motorcycles.length
}

