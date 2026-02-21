<template>
  <div>
    <h2>Gallery</h2>
    <div v-if="pending">Loading…</div>
    <div v-else-if="error">Error loading images: {{ error.message }}</div>
    <div v-else>
      <div
        v-if="Object.keys(sortByUser).length !== 0"
        v-for="(userGallery, index) in Object.values(sortByUser)"
        :key="index"
      >
        <hr v-if="index !== 0" />
        <h2>{{ userGallery.name }}</h2>
        <p>Albums: {{ userGallery.albums.length }}</p>
        <p>Posts: {{ userGallery.posts.length }}</p>
        <p>Comments: {{ userGallery.comments.length }}</p>
        <div class="gallery">
          <template v-for="img in userGallery.photos.slice(0, visibleCount[index] || INITIAL_PHOTOS)" :key="img.id">
            <img :src="img.picture" :alt="img.title" class="photo" loading="lazy" />
          </template>
        </div>
        <button
          v-if="userGallery.photos.length > (visibleCount[index] || INITIAL_PHOTOS)"
          @click="showMore(index, userGallery.photos.length)"
        >
          Show more ({{ userGallery.photos.length - (visibleCount[index] || INITIAL_PHOTOS) }} remaining)
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const INITIAL_PHOTOS = 6;
const LOAD_MORE_COUNT = 12;
const visibleCount = ref({});

function showMore(index, total) {
  const current = visibleCount.value[index] || INITIAL_PHOTOS;
  visibleCount.value[index] = Math.min(current + LOAD_MORE_COUNT, total);
}

const {
  data: gallery,
  pending,
  error,
} = await useFetch('/api/gallery', { lazy: true });

const sortByUser = computed(() => {
  if (!gallery.value) return {};
  const { images, userStats } = gallery.value;

  return images.reduce((acc, img) => {
    const stats = userStats[img.userId];
    if (!acc[img.userId]) {
      acc[img.userId] = {
        name: img.userName,
        photos: [],
        albums: stats?.albums || [],
        posts: stats?.posts || [],
        comments: stats?.comments || [],
      };
    }
    acc[img.userId].photos.push(img);
    return acc;
  }, {});
});
</script>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1svw;
}
.img-gallery {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.photo {
  max-width: 100%;
  height: auto;
  object-fit: cover;
}
</style>
