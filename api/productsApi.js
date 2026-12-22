
const API_URL = 'https://dummyjson.com';

// Запрос с ограничением времени ожидания
const fetchWithTimeout = async (url) => {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Сервер не ответил за 15 секунд.');
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
};

// Получение всех товаров
export const getProducts = async (limit = 30, skip = 0) => {
  const data = await fetchWithTimeout(
    `${API_URL}/products?limit=${limit}&skip=${skip}`
  );

  return data.products;
};

// Получение категорий
export const getCategories = async () => {
  return await fetchWithTimeout(
    `${API_URL}/products/category-list`
  );
};

// Поиск товаров
export const searchProducts = async (query) => {
  const data = await fetchWithTimeout(
    `${API_URL}/products/search?q=${encodeURIComponent(query)}`
  );

  return data.products;
};

// Получение товаров определённой категории
export const getProductsByCategory = async (category) => {
  const data = await fetchWithTimeout(
    `${API_URL}/products/category/${encodeURIComponent(category)}`
  );

  return data.products;
};

// Получение одного товара
export const getProductById = async (id) => {
  return await fetchWithTimeout(`${API_URL}/products/${id}`);
};
