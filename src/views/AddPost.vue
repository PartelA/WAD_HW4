<template>
  <div class="form-container">
    <form class="form" @submit.prevent="addPost">
      <h3>Add Post</h3>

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

      <button type="submit" class="addPost">Add</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "AddPost",
  data() {
    return {
      post: {
        body: ""
      },
    };
  },
  methods: {
    addPost() {
      var data = {
        body: this.post.body
      };

      fetch("http://localhost:3000/api/posts", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to add post");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        this.$router.push("/api/allposts");
      })
      .catch((e) => {
        console.log(e);
        alert("Could not add post");
      });
    },
  },
};
</script>
