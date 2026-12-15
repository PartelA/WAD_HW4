<template>
  <div class="form-container">
    <form class="form" @submit.prevent="LogIn">
      <div class="input-row">
        <label for="email">Email</label>
        <input type="email" id="email" placeholder="Email" required v-model="email" />
      </div>

      <div class="input-row">
        <label for="password">Password</label>
        <input type="password" id="password" placeholder="Password" required v-model="password" />
      </div>

      <p v-if="errMsg" class="error">{{ errMsg }}</p>

      <div class="buttons">
        <button type="submit">Login</button>
        <span>Or</span>
        <button type="button" @click="$router.push('/api/signup')">Signup</button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "LogIn",
  data() {
    return {
      email: "",
      password: "",
      errMsg: "",
    };
  },
  methods: {
    async LogIn() {
      try {
        const response = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email: this.email, password: this.password }),
        });
        const data = await response.json();

        // Shows the server's error message if the login failed
        if (!response.ok) {
          this.errMsg = data.error;
          return;
        }
        this.$router.push("/");
      } catch (e) {
        console.log(e);
        this.errMsg = "Could not connect to the server";
      }
    },
  },
};
</script>
