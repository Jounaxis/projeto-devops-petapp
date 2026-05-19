export function manterSomenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

export function emailValido(valor: string) {
  return /\S+@\S+\.\S+/.test(valor);
}

export function campoVazio(valor: string) {
  return !valor.trim();
}

export function numeroInvalido(valor: string) {
  return valor.trim() !== "" && isNaN(Number(valor));
}

export function tamanhoExato(valor: string, tamanho: number) {
  return valor.length === tamanho;
}

export function tamanhoEntre(valor: string, minimo: number, maximo: number) {
  return valor.length >= minimo && valor.length <= maximo;
}