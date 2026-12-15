<template>
  <div class="form-container">
    <form class="form" @submit.prevent="SignUp">
      <div class="input-row">
        <label for="email">Email</label>
        <input type="email" id="email" placeholder="Email" required v-model="email" />
      </div>

      <div class="input-row">
        <label for="password">Password</label>
        <input type="password" id="password" placeholder="Password" required v-model="password" />
      </div>

      <p v-if="errMsg" class="error">{{ errMsg }}</p>

      <button type="submit">Signup</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "SignUp",
  data() {
    return {
      email: "",
      password: "",
      errMsg: "",
    };
  },
  methods: {
    async SignUp() {
      // Makes sure that the password is 8-15 characters and has a capital letter and a number
      if (this.password.length < 8 || this.password.length >= 16 || !/[A-Z]/.test(this.password) || !/[0-9]/.test(this.password)) {
        this.errMsg = "Password must be 8-15 characters long and include a capital letter and a number";
        return;
      }

      try {
        const response = await fetch("http://localhost:3000/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email: this.email, password: this.password }),
        });
        const data = await response.json();

        // Shows the server's error message if the signup failed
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
