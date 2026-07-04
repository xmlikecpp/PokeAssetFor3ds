<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router'
import { RouterView } from 'vue-router'
const current = ref(true)
const router = useRouter()
const change = () => {
  current.value ? router.push("/prefab") : router.push("/")
  console.log(current.value);

  current.value = !current.value
}
</script>

<template>
  <div>
    <RouterView />
    <div class="route_button" @click="change">
      {{ current ? "🎮" : "🔧" }}
    </div>
  </div>
</template>

<style scoped>
* {
  padding: 0;
  margin: 0;
  overflow: hidden;
}

.route_button {
  position: absolute;
  left: 2rem;
  bottom: 5rem;
  border-radius: 50%;
  border: 1px solid black;
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgb(31, 110, 101);
  transition: .3s;
  cursor: pointer;
}
</style>
