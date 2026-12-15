<template>
  <div class="AllPosts">

    <aside class="sidebar"></aside>

    <main id="post-list">

      <div class="top-buttons">
        <button @click="Logout">Logout</button>
      </div>

      <div class="posts">
        <router-link
            class="item"
            v-for="post in posts"
            :key="post.id"
            :to="'/api/apost/' + post.id"
        >
          <div class="date">
            {{ formatDate(post.date) }}
          </div>

          <div class="body">
            {{ post.body }}
          </div>
        </router-link>

        <p v-if="posts.length === 0" class="empty">
          No posts available.
        </p>
      </div>

      <div class="bottom-buttons">
        <button @click="$router.push('/api/addpost')">
          Add post
        </button>

        <button @click="deleteAllPosts">
          Delete all
        </button>
      </div>

    </main>

    <aside class="sidebar"></aside>

  </div>
</template>

<script>
export default {
  name: "AllPosts",

  data() {
    return {
      posts: []
    };
  },

  methods: {
    fetchPosts() {
      fetch("http://localhost:3000/api/posts", {
        credentials: "include"
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }
        return response.json();
      })
      .then((data) => (this.posts = data))
      .catch((err) => console.log(err.message));
    },

    deleteAllPosts() {
      fetch("http://localhost:3000/api/posts", {
        method: "DELETE",
        credentials: "include"
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete posts");
        }
        return response.json();
      })
      .then(() => {
        this.fetchPosts();
      })
      .catch((err) => console.log(err.message));
    },

    Logout() {
      fetch("http://localhost:3000/auth/logout", {
        credentials: "include"
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to log out");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        console.log("jwt removed");
        this.$router.push("/api/login");
      })
      .catch((err) => console.log(err.message));
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    }
  },

  mounted() {
    this.fetchPosts();
    console.log("mounted");
  },
};
</script>

<style scoped>
.AllPosts {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  gap: 12px;
  min-height: 400px;
}

.sidebar {
  background: #bfbfbf;
  border-radius: 10px;
}

#post-list {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.posts {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.item {
  display: block;
  background: #d9d9d9;
  padding: 10px 12px;
  min-height: 70px;
  border-radius: 10px;
  text-decoration: none;
  color: black;
  font-family: "Courier New", monospace;
  font-size: 13px;
}

.item:hover {
  background: #c9c9c9;
}

.date {
  text-align: right;
  font-size: 12px;
  margin-bottom: 15px;
}

.body {
  text-align: left;
  overflow-wrap: anywhere;
}

.bottom-buttons {
  display: flex;
  justify-content: space-between;
}

.empty {
  color: #777;
  padding: 30px;
}

@media (max-width: 500px) {
  .AllPosts {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }
}
</style>
