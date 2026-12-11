<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import wipNgajar from "../assets/images/wipngajar0.webp";
import wipP1 from "../assets/images/wipp1.webp";
import canvaIcon from "../assets/icons/canva.webp";
import madsIcon from "../assets/icons/mads.webp";
import mkrtIcon from "../assets/icons/mkrt.webp";
import vscIcon from "../assets/icons/vsc.webp";

const isOpen = ref(false);
const activePhotoIndex = ref(0);
const folderFront = ref(null);
const photoViewer = ref(null);

const photos = [
  { src: wipNgajar, title: "Belajar Bersama", description: "WIP ngajar coyy", alt: "WIP ngajar" },
  { src: wipP1, title: "Berbagi Ilmu", description: "Gak tau dari jaman apa", alt: "Tahun 60an" },
];

const activePhoto = computed(() => photos[activePhotoIndex.value]);

function toggleAlbum() {
  isOpen.value = !isOpen.value;
}

function handleFolderClick(event) {
  if (event.target.classList.contains("folder-back") || event.target.classList.contains("folder")) {
    toggleAlbum();
  }
}

async function showPhoto(index) {
  activePhotoIndex.value = (index + photos.length) % photos.length;
  await nextTick();
  if (!photoViewer.value.open) photoViewer.value.showModal();
}

function closeViewer() {
  photoViewer.value.close();
}

function handleBackdropClick(event) {
  if (event.target === photoViewer.value) closeViewer();
}

function handleViewerClose() {
  const activePaper = document.querySelectorAll(".paper")[activePhotoIndex.value];
  activePaper?.focus();
}

function handleEscape(event) {
  if (event.key === "Escape" && !photoViewer.value.open && isOpen.value) {
    event.preventDefault();
    isOpen.value = false;
    folderFront.value?.focus();
  }
}

onMounted(() => document.addEventListener("keydown", handleEscape));
onBeforeUnmount(() => document.removeEventListener("keydown", handleEscape));
</script>

<template>
  <section class="portfolio-container">
    <h1 class="main-title">WIP: on Journeyy!!!</h1>
    <div class="content-wrapper">
      <div class="left-section">
        <div class="badge-card rotated-left">
          <span class="edition-text">open to contribute!</span>
          <div class="badge-icons" aria-hidden="true">
            <span></span>
            <span>✦</span>
          </div>
        </div>
        <p class="tagline">Mandiri dan<br />profesional<br />berakhlak mulia</p>
      </div>

      <div class="folder-container">
        <div class="album" id="wip-album">
          <div class="folder-stage">
            <div class="folder" :class="{ open: isOpen }" id="wip-folder" @click="handleFolderClick">
              <div class="folder-back" aria-hidden="true"></div>
              <div class="paper-stack" id="wip-photo-stack" :aria-hidden="String(!isOpen)" :inert="!isOpen">
                <button class="paper paper-1" type="button" @click.stop="showPhoto(0)">
                  <img :src="photos[0].src" width="480" height="360" decoding="async" loading="lazy" :alt="photos[0].alt" />
                </button>
                <button class="paper paper-3" type="button" @click.stop="showPhoto(1)">
                  <img :src="photos[1].src" width="480" height="360" decoding="async" loading="lazy" :alt="photos[1].alt" />
                </button>
              </div>
              <button
                ref="folderFront"
                class="folder-front"
                type="button"
                :aria-expanded="String(isOpen)"
                aria-controls="wip-photo-stack"
                :aria-label="isOpen ? 'Tutup album foto' : 'Buka album foto'"
                @click.stop="toggleAlbum"
              >
                <span class="folder-label"></span>
              </button>
            </div>
          </div>

          <section class="vision-card" aria-labelledby="vision-title">
            <h2 id="vision-title">Visi</h2>
            <p>Mencetak individu dan kelompok yang mandiri dan profesional di bidang informatika, memiliki jiwa leadership dan entrepreneurship, serta berorganisasi berlandaskan akhlak mulia.</p>
          </section>
        </div>
      </div>

      <div class="right-section">
        <div class="profile-info">
          <h2>WIP:<br />Journey!!</h2>
          <p class="subtitle">WIP on Utility</p>
        </div>
        <nav class="menu-card rotated-right" aria-label="Navigasi utama">
          <ul>
            <li><span class="menu-icon"></span><RouterLink to="/">Home</RouterLink><span class="check-icon" aria-hidden="true">✓</span></li>
            <li><span class="menu-icon"></span><RouterLink to="/bidang">Bidang</RouterLink></li>
            <li><span class="menu-icon"></span><RouterLink to="/project">Project</RouterLink></li>
          </ul>
        </nav>
        <a class="inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500" href="#">
          Hayu liat liat
        </a>
      </div>

      <img :src="canvaIcon" alt="" width="64" height="64" loading="lazy" class="float tl" aria-hidden="true" />
      <img :src="madsIcon" alt="" width="64" height="64" loading="lazy" class="float tr" aria-hidden="true" />
      <img :src="mkrtIcon" alt="" width="64" height="64" loading="lazy" class="float bl" aria-hidden="true" />
      <img :src="vscIcon" alt="" width="64" height="64" loading="lazy" class="float br" aria-hidden="true" />
    </div>
  </section>

  <dialog ref="photoViewer" class="photo-viewer" id="photo-viewer" aria-labelledby="viewer-title" @click="handleBackdropClick" @close="handleViewerClose" @cancel.prevent="closeViewer">
    <div class="viewer-header">
      <span id="viewer-count">{{ activePhotoIndex + 1 }} / {{ photos.length }}</span>
      <button class="viewer-close" type="button" aria-label="Tutup foto" @click="closeViewer">&times;</button>
    </div>
    <div class="viewer-image-wrap">
      <img :src="activePhoto.src" :alt="activePhoto.alt" />
    </div>
    <div class="viewer-footer">
      <button class="viewer-nav" type="button" aria-label="Foto sebelumnya" @click="showPhoto(activePhotoIndex - 1)">&#8592;</button>
      <div class="viewer-caption">
        <h2 id="viewer-title">{{ activePhoto.title }}</h2>
        <p>{{ activePhoto.description }}</p>
      </div>
      <button class="viewer-nav" type="button" aria-label="Foto berikutnya" @click="showPhoto(activePhotoIndex + 1)">&#8594;</button>
    </div>
  </dialog>
</template>
