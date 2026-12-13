# Versão Git independente

A entrega parte de dois estados de código:

- `main`: snapshot preservado da versão Fusion Studio.
- `feature/minimal-zoom-navigation`: redesign da versão v3.

O arquivo `portfolio-nicolas-v3-minimal-zoom.git.bundle`, entregue separadamente, contém o histórico local das duas branches. Para importar:

```bash
git clone -b feature/minimal-zoom-navigation portfolio-nicolas-v3-minimal-zoom.git.bundle portfolio-nicolas-git
cd portfolio-nicolas-git
```

Veja as diferenças:

```bash
git diff main...feature/minimal-zoom-navigation
```

Para publicar no SEU GitHub, primeiro configure um repositório remoto sob seu controle e faça o push. Não foi feita publicação automática.
