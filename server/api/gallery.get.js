export default defineEventHandler(async () => {
  const storage = useStorage('storage');

  const [images, users] = await Promise.all([
    storage.getItem('/gallery/gallery-db.json'),
    $fetch('https://jsonplaceholder.typicode.com/users'),
  ]);

  const usersWithStats = await Promise.all(
    users.map(async (user) => {
      const [albums, posts, comments] = await Promise.all([
        $fetch(`https://jsonplaceholder.typicode.com/users/${user.id}/albums`),
        $fetch(`https://jsonplaceholder.typicode.com/users/${user.id}/posts`),
        $fetch(`https://jsonplaceholder.typicode.com/users/${user.id}/comments`),
      ]);
      return { id: user.id, albums, posts, comments };
    })
  );

  const userStatsMap = Object.fromEntries(
    usersWithStats.map((u) => [u.id, u])
  );

  return { images, userStats: userStatsMap };
});
