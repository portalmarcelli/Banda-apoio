# Banda de Apoio — Louvor (versão 0.3: Etapas 1 a 3)

App de acompanhamento ao vivo: pads com transposição para os 12 tons e bateria acústica gravada com 13 estilos e 4 intensidades. Roda no Chrome do Android e funciona offline depois de instalado.

## Arquivos

```
Banda de Apoio Louvor/
  index.html            o app completo (HTML + CSS + JavaScript)
  sw.js                 service worker (funcionamento offline)
  manifest.webmanifest  dados de instalação (ícone, nome)
  icon-192.png / icon-512.png
  drums/acoustic/       66 amostras WAV da bateria + kit.json + CREDITOS.txt (10 MB)
  testar-no-pc.ps1      abre o app no PC para testar
```

## Testar no computador

Clique com o botão direito em `testar-no-pc.ps1` → **Executar com o PowerShell**. O Chrome/Edge abre em `http://localhost:8080`.
(Abrir o `index.html` com dois cliques também funciona, mas aí o navegador não deixa ler a pasta `drums/`, e o app usa a bateria sintetizada.)

## Instalar no Android

O Chrome só libera bateria acústica, modo offline e "tela sempre ligada" quando o app é aberto por um endereço **https** ou **localhost**. Há duas formas:

### Opção A — Hospedagem gratuita (mais simples; precisa de internet só na instalação)
1. Crie uma conta gratuita no GitHub, crie um repositório e envie o conteúdo desta pasta (ou use o Netlify, arrastando a pasta em app.netlify.com/drop).
2. Ative o GitHub Pages (Settings → Pages → branch `main`).
3. No celular, abra o endereço no **Chrome** → menu ⋮ → **Instalar app** (ou "Adicionar à tela inicial").
4. Abra o app uma vez com internet e espere uns segundos: ele baixa e guarda tudo, inclusive a bateria.
5. Para conferir, ative o modo avião e abra o app: deve funcionar normalmente. Em **Config. → Diagnóstico**, "Modo offline" deve aparecer como **ativo**.

### Opção B — 100% local, sem nenhum servidor externo
1. Copie a pasta inteira para o celular (cabo USB ou Google Drive → baixar).
2. Instale um app de servidor web local da Play Store (ex.: "Simple HTTP Server").
3. Aponte o servidor para a pasta e inicie na porta 8080.
4. No Chrome, abra `http://localhost:8080` → ⋮ → **Instalar app**.
Depois de instalado, o app abre offline mesmo com o servidor desligado.

### Antes do culto
- Abra o app e toque em **Ativar áudio** (o navegador exige um toque antes de qualquer som). Nada toca sozinho.
- Ligue o "Não perturbe" do Android para evitar notificações.
- Use cabo P2 ou interface de áudio até a mesa. Bluetooth tem atraso.
- Deixe o volume do celular no máximo e controle o nível na mesa. O limitador interno segura picos.

## Uso ao vivo (aba "Ao vivo")

| Controle | O que faz |
|---|---|
| **Tom** (12 botões) + Maior/Menor | Troca o tom do pad na hora, com crossfade curto. A bateria não é afetada. |
| **PAD** | Liga (fade-in) / desliga (fade-out). ‹ › trocam o modelo sem cortar. |
| **BATERIA** | Liga / desliga suavemente. O estilo escolhido na lista entra no próximo compasso. |
| **− BPM +**, campo numérico, **TAP** | Muda o andamento sem cortar e sem alterar o timbre. TAP: toque 3 ou 4 vezes no tempo. |
| **Suave / Moderado / Forte / Clímax** | Muda a intensidade no próximo compasso (ou no próximo tempo, em Bateria → Ajustes). O botão pontilhado indica a mudança agendada. |
| **Virada** | Virada no fim do compasso, com prato no tempo 1. **Virada ↑** faz a virada e já sobe um nível. |
| **Prato** | Prato de ataque na próxima semicolcheia. |
| **Crescer / Reduzir** | Sobe ou desce um nível a cada 2 compassos (ajustável). Toque de novo para cancelar. |
| **Pausar / Retomar** | Silencia a bateria mantendo o tempo correndo. Retomar volta no próximo compasso, com prato. |
| **Finalizar no compasso** | Prato + bumbo no próximo tempo 1 e a bateria para. |
| **PARAR SUAVE** | Fade-out de tudo (4 s por padrão, ajustável em Config.). Começa na hora. |
| **PARAR AGORA** | Corta tudo imediatamente, cancela eventos agendados e impede que algo volte a tocar sozinho. |

Situações típicas: ministração prolongada → **BATERIA** (desliga) e o pad continua. Vocalista mudou o tom → toque o novo tom. Repetiram o refrão → o acompanhamento simplesmente continua.

## Repertório e ajuste da manhã

- O cartão **Música**, no Ao vivo, mostra a música selecionada com tom, BPM, estilo, pad e observações. Escolher outra música **não muda nada** no som: só depois de tocar em **Aplicar esta música** o app carrega tom, pad, BPM, estilo, intensidade e estalo. O que já está tocando segue sem parar: o pad faz crossfade e a bateria muda no próximo compasso.
- **Original / −½ tom / −1 tom**: transpõe todas as músicas de uma vez (para as ministrações da manhã). Se uma música já estiver aplicada, o pad muda de tom na hora.
- Aba **Repertório**: as 27 músicas já estão cadastradas com estilo, pad e intensidade sugeridos e **BPM estimado (≈)**. Os tons originais estão em branco ("—") porque não foi possível confirmá-los numa fonte confiável.
- Para preencher uma música:
  1. No PC, toque junto com a gravação.
  2. Escolha o tom e acerte o BPM no TAP.
  3. Em Repertório → Editar, toque em **"Usar tom, BPM, estilo e pad que estão no Ao vivo agora"** e depois em **Salvar**.

  Se a captura for feita com o ajuste da manhã ligado, o app guarda o tom original.

## Estalo

- **Estalo 2 e 4** (botão no Ao vivo): soma estalos de dedo com reverb leve a qualquer estilo de bateria (no 6/8 cai no 2º pulso; no 3/4, no 2 e 3).
- Estilo **Só estalo (sem bateria)**: no Suave é só estalo; nos níveis maiores entram bumbo leve, shaker e palmas.
- O volume do estalo fica em Bateria → Ajustes. O estalo e a palma são sintetizados (sons curtos e leves); o resto da bateria continua gravado.

## Estilos de bateria

4/4: Worship lento (meia-marcação), Worship moderado, Worship intenso, Balada, Pop worship, Louvor animado, Batida acústica suave (cross-stick + shaker), Acústico com pandeirola, Groove de tons (surdo, ideal para pontes), Crescimento instrumental.
6/8: Worship 6/8, Balada 6/8 marcada. 3/4: Balada 3/4.
Cada estilo tem padrões próprios para as 4 intensidades. Em 6/8 o BPM é o pulso (semínima pontuada).

## Pads

- **7 pads gerados no próprio app** (Soft, Warm, Ambient, Deep, Bright, Cinematic, Ethereal). São **neutros** (tônica, quinta e nona, sem terça), então servem tanto em tom maior quanto em menor.
- **Importar os seus** (aba Pads): escolha o arquivo, informe em que tom ele foi gravado e se é neutro, maior ou menor. Um arquivo em Dó já cobre os 12 tons. O app transpõe no máximo 6 semitons para cima ou para baixo, para não distorcer.
- Se algum tom ficar artificial, importe um segundo arquivo do mesmo pad gravado em outro tom ("Adicionar outro tom a…"). O app usa automaticamente o mais próximo.
- Se o pad for de acorde maior e o tom estiver em menor (ou o contrário), aparece um aviso.
- Ajustes: fade-in/out, tempo de transição, brilho, corte de graves (para não brigar com a mão esquerda do teclado), crossfade do loop.

## Backup

Config. → **Exportar configurações (JSON)**. Marque "incluir os áudios importados" para levar também os pads para outro aparelho. Para restaurar, use **Importar backup**.

## O que foi verificado

Testes automatizados no Google Chrome do PC, em modo headless, com o motor real de Web Audio: os 13 ritmos validados; kit acústico carregando; pad e bateria tocando juntos; troca de tom com crossfade (1 camada ao final); BPM e intensidade mudando sem reiniciar o pad; virada, Crescer, pausa/retomada; troca de estilo 4/4 → 6/8 sem parar; troca de kit sem parar; PARAR SUAVE e PARAR AGORA (silêncio total, nada volta sozinho); sem clipping na saída; limite de pads em memória.
**Ainda não foi testado num celular Android físico.** Latência, estabilidade em uso prolongado, comportamento com a tela bloqueada e consumo de bateria precisam ser conferidos no seu aparelho.

## Limitações conhecidas

- A transposição usa mudança de velocidade (playbackRate), então o loop do pad fica até ~40% mais rápido ou mais lento nos tons extremos. Em pads isso quase não se percebe; se incomodar, use a importação por tom.
- A primeira vez que cada pad gerado é usado leva cerca de 1–2 s para ser preparado (o app já prepara o pad selecionado ao ativar o áudio). Depois fica em memória.
- O kit acústico tem tom agudo e surdo gravados. O tom médio é o agudo afinado mais grave.
- Com a tela bloqueada ou com o app em segundo plano, o Android pode atrasar ou pausar a bateria. Mantenha o app aberto na tela; a opção "manter tela ligada" ajuda.
- Arquivos de pad muito longos são cortados nos primeiros 60 s (ajustável) para economizar memória.
- Ainda não implementado (próximas etapas): baixo, sintetizadores, repertório/playlists, cenas e transição entre músicas.

## Adicionar novos áudios e ritmos

- **Pads:** pela aba Pads, sem mexer em código.
- **Ritmos:** em `index.html`, procure `STYLES-BEGIN`. Cada linha é um compasso em grade: `.` = nada, `1`–`9` = força. Peças: `k` bumbo, `s` caixa, `x` cross-stick, `h` chimbal fechado, `o` aberto, `p` pedal, `d` condução, `c` ataque, `t1`/`t2`/`t3` tons, `sh` shaker, `tb` pandeirola.
- **Trocar samples de bateria:** substitua os WAV em `drums/acoustic` mantendo os nomes, ou edite o `kit.json`. Depois aumente o número de `CACHE` em `sw.js` (ex.: `v4`) para os celulares baixarem a versão nova.

Créditos da bateria: veja `drums/acoustic/CREDITOS.txt` (Virtuosity Drums, CC0).
