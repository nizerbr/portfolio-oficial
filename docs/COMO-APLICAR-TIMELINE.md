# Aplicar Academic Timeline 3D no portfólio

O trabalho foi preparado na branch local `feature/academic-timeline-3d`. **Não foi enviado ao GitHub**.

## Se sua pasta já tem a versão 3.2 com Formações acadêmicas

Use o arquivo `academic-timeline-v3.2-para-v3.3.patch`. Em uma árvore de trabalho limpa:

```bash
cd ~/Documentos/portfolio-oficial
git switch develop
git switch -c feature/academic-timeline-3d
git apply --check ~/Downloads/academic-timeline-v3.2-para-v3.3.patch
git apply ~/Downloads/academic-timeline-v3.2-para-v3.3.patch
git add -A
git commit -m "feat: Academic Timeline 3D na formação acadêmica"
git push -u origin feature/academic-timeline-3d
```

## Se seu GitHub ainda está na versão 3.0 sem Split Navigation

Use **em vez disso** o `academic-timeline-v3-para-v3.3-completo.patch` e aplique os mesmos comandos acima, alterando o nome do patch em ambas as linhas de `git apply`. Esse patch inclui as mudanças de navegação Split e a seção acadêmica necessárias desde v3.0.

Se algum `git apply --check` falhar, pare antes de aplicar o patch e compare `git status` e `git log --oneline --all --decorate`. Não use `--force` nem `git reset --hard` para tentar resolver.

Depois, abra um Pull Request da branch `feature/academic-timeline-3d` para `develop` e só incorpore à `main` após verificar o site. As tags já existentes continuam intocadas.
