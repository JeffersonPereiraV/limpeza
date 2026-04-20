import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { adicionarEstoque, getProdutos } from "../storage/produtos";

import { addProduto } from "../storage/produtos";
import { corEstoque } from "../utils/calculos";

export default function ProdutosScreen() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [precoCompra, setPrecoCompra] = useState("");
  const [precoVenda, setPrecoVenda] = useState("");

  const [entradaId, setEntradaId] = useState(null);
  const [quantidadeEntrada, setQuantidadeEntrada] = useState("");

  async function load() {
    const data = await getProdutos();
    setProdutos(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd() {
    if (!nome || !precoCompra || !precoVenda) return;

    await addProduto({
      nome,
      precoCompra: Number(precoCompra),
      precoVenda: Number(precoVenda),
      estoque: 0,
      estoqueMinimo: 5,
    });

    setNome("");
    setPrecoCompra("");
    setPrecoVenda("");

    load();
  }

  async function handleEntrada() {
    if (!quantidadeEntrada) return;

    await adicionarEstoque(entradaId, Number(quantidadeEntrada));

    setEntradaId(null);
    setQuantidadeEntrada("");

    load();
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Produtos</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{ borderWidth: 1, marginVertical: 5, padding: 8 }}
      />

      <TextInput
        placeholder="Preço Compra"
        value={precoCompra}
        onChangeText={setPrecoCompra}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginVertical: 5, padding: 8 }}
      />

      <TextInput
        placeholder="Preço Venda"
        value={precoVenda}
        onChangeText={setPrecoVenda}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginVertical: 5, padding: 8 }}
      />

      <Button title="Adicionar Produto" onPress={handleAdd} />

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginTop: 10, padding: 10, borderWidth: 1 }}>
            <Text>{item.nome}</Text>
            <Text>Venda: R$ {item.precoVenda}</Text>
            <Text>Estoque: {item.estoque}</Text>

            <Text style={{ color: corEstoque(item.estoque) }}>●</Text>

            <TouchableOpacity onPress={() => setEntradaId(item.id)}>
              <Text style={{ color: "blue", marginTop: 5 }}>
                + Entrada de Estoque
              </Text>
            </TouchableOpacity>

            {entradaId === item.id && (
              <View>
                <TextInput
                  placeholder="Quantidade"
                  value={quantidadeEntrada}
                  onChangeText={setQuantidadeEntrada}
                  keyboardType="numeric"
                  style={{ borderWidth: 1, marginVertical: 5, padding: 8 }}
                />

                <Button title="Confirmar" onPress={handleEntrada} />
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}
