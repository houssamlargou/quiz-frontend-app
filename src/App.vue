<template>
  <header class="app-nav">
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/quiz">Quiz</router-link>
    </nav>
  </header>
  <main class="app">
    <router-view/>
  </main>
</template>