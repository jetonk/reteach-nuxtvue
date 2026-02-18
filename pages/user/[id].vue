<template>
  <AwesomeArticle>
    <h1>User Todo's</h1>
    <div class="filters">
      <span>
        <label for="all">Show all</label>
        <input type="checkbox" id="all" v-model="showAll" />
      </span>
      <span>
        <label for="completed">Show completed</label>
        <input type="checkbox" id="completed" v-model="showCompleted" />
      </span>
      <span>
        <label for="pending">Show pending</label>
        <input type="checkbox" id="pending" v-model="showPending" />
      </span>
      <span>
        <label for="limit">Limit </label>
        <select id="limit" v-model="limit">
          <option v-for="opt in limitOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </span>
    </div>
    <ul>
      <li v-for="todo in filteredTodos" :key="todo.id" class="todo-item">
        <h4>{{ todo.title }}</h4> 
        <input type="checkbox" v-model="todo.completed" />
        <p>Status: {{ todo.completed ? 'Completed' : 'Pending' }}</p>
      </li>
    </ul>
  </AwesomeArticle>
</template>

<script setup lang="ts">
const route = useRoute();

const showAll = ref<boolean>(true);
const showCompleted = ref<boolean>(false);
const showPending = ref<boolean>(false);

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface LimitOption {
  value: number;
  label: string;
}

const limitOptions: LimitOption[] = [
  { value: 3, label: '3 items' },
  { value: 5, label: '5 items' },
  { value: 10, label: '10 items' },
];
const limit = ref<number>(10);

watch([showCompleted, showPending], () => {
  showAll.value = !showCompleted.value && !showPending.value;
});

watch(showAll, (val) => {
  if (val) {
    showCompleted.value = false;
    showPending.value = false;
  }
});


const { data: todos } = useAsyncData<Todo[]>(() =>
  fetch(
    `https://jsonplaceholder.typicode.com/users/${route.params.id}/todos`
  ).then((res) => res.json())
);

const filteredTodos = computed(() => {
  if (!todos.value) return [];
  if (showAll.value) return todos.value.slice(0, limit.value);
  if (!showCompleted.value && !showPending.value) return [];
  return todos.value
    .filter((todo) => {
      if (todo.completed && showCompleted.value) return true;
      if (!todo.completed && showPending.value) return true;
      return false;
    })
    .slice(0, limit.value);
});
</script>

<style scoped>
.todo-item {
  display: flex;
  gap: 10px;
  align-items: center;
}
.filters {
  display: flex;
  gap: 10px;
}
</style>