<template>
  <div class="form-container">
    <form class="form" @submit.prevent="updatePost">
      <h3>A Post</h3>

      <div class="input-row">
        <label for="body">Body</label>
        <input
            name="body"
            type="text"
            id="body"
            placeholder="body"
            required
            v-model="post.body"
        />
      </div>

      <div class="buttons">
        <button type="submit" class="updatePost" :disabled="!post.id">
          Update
        </button>
        <button type="button" @click="deletePost" class="deletePost" :disabled="!post.id">
          Delete
        </button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "APost",
  data() {
    return {
      post: {
        id: "",
        body: ""
      },
    };
  },
  methods: {
    fetchAPost(id) {
      fetch(`http://localhost:3000/api/posts/${id}`, {
        credentials: "include"
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch post");
          }
          return response.json();
        })
        .then((data) => (this.post = data))
        .catch((err) => console.log(err.message));
    },

    updatePost() {
      fetch(`http://localhost:3000/api/posts/${this.post.id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          body: this.post.body
        }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to update post");
          }
          return response.json();
        })
        .then((data) => {
          console.log(data);
          this.$router.push("/api/allposts");
        })
        .catch((e) => {
          console.log(e);
          alert("Could not update post");
        });
    },

    deletePost() {
      fetch(`http://localhost:3000/api/posts/${this.post.id}`, {
        method: "DELETE",
        credentials: "include"
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to delete post");
          }
          return response.json();
        })
        .then((data) => {
          console.log(data);
          this.$router.push("/api/allposts");
        })
        .catch((e) => {
          console.log(e);
          alert("Could not delete post");
        });
    },
  },
  mounted() {
    this.fetchAPost(this.$route.params.id);
  },
};
</script>
