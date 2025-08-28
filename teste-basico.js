    import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 10, // 10 usuários virtuais
  duration: '10s', // por 10 segundos
};

export default function () {
  const res = http.get('https://test-api.k6.io/public/crocodiles/');
  check(res, {
    'status 200': (r) => r.status === 200,
  });
  sleep(1); // espera 1 segundo entre as requisições
}