export async function adicionarEstoque(id, quantidade) {
  const produtos = await getProdutos();

  const novos = produtos.map((p) => {
    if (p.id === id) {
      return {
        ...p,
        estoque: p.estoque + quantidade,
      };
    }
    return p;
  });

  await AsyncStorage.setItem("PRODUTOS", JSON.stringify(novos));
}
