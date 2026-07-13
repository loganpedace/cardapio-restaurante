// O import dinâmico é necessário para que o Module Federation
// consiga inicializar o "shared scope" (dependências compartilhadas)
// antes de qualquer outro código rodar.
import('./bootstrap');
