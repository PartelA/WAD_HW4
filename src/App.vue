<template>
  <div>
    <header>
      <nav>
        <router-link to="/">Home</router-link> |
        <router-link to="/contacts">Contacts</router-link>
      </nav>
    </header>

    <router-view />

    <footer></footer>
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
/* Page layout */
#app {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  color: black;
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  padding: 0 10px;
}

header,
footer,
.form-container {
  background: #bfbfbf;
  border-radius: 10px;
  margin: 12px 0;
}

header {
  padding: 12px;
  font-family: "Courier New", monospace;
  font-size: 16px;
}

footer {
  height: 40px;
}

nav a {
  color: black;
  text-decoration: none;
}

nav a.router-link-exact-active {
  font-weight: bold;
}

/* Form pages (login, signup, add post, a post, contacts) */
.form-container {
  padding: 25px;
}

.form {
  max-width: 340px;
  margin: auto;
  background: #ebefdc;
  padding: 20px;
  border-radius: 12px;
}

.form h3 {
  font-size: 15px;
  font-weight: normal;
  margin: 0 0 10px;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 12px 0;
}

.input-row label {
  width: 70px;
  text-align: right;
}

.input-row input {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 10px;
  text-align: center;
  font-size: 13px;
}

.buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

button {
  background: #91b4db;
  border: none;
  padding: 6px 22px;
  border-radius: 20px;
  font-size: 13px;
  color: black;
  cursor: pointer;
}

button:hover {
  background: #789fc9;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error {
  color: red;
}
</style>
