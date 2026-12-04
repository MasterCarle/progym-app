# proGYM 3.3.0 — Program Review & Performance Analytics

## Nuove funzionalità
- **Scheda → Analizza e migliora la scheda:** mostra aspetti positivi, volumi settimanali per gruppo e controlli ragionati di serie, range e recuperi. Propone modifiche facoltative: selezionale e conferma prima di applicarle. Il programma precedente viene archiviato, gli ID esercizio vengono mantenuti e le registrazioni non vengono sovrascritte.
- **Revisione approfondita con AI esterna:** genera una richiesta che include soltanto il programma e alcune preferenze utili, da copiare volontariamente in ChatGPT o altra AI. Il risultato non viene applicato automaticamente: importazione JSON con anteprima e conferma separata.
- **Progressi → Settimana / Mese:** sedute, serie, ripetizioni, volume-carico, durata media disponibile e confronti fra esercizi equivalenti, senza confondere cambi di carico o di numero di serie con un miglioramento.
- **Riepilogo giornaliero premium:** intestazione e durata in evidenza, colorazione più marcata per confronti attendibili.

## Limiti di interpretazione
- Il volume-carico è un indice di lavoro registrato, non una misura dell'ipertrofia; i movimenti a corpo libero e gli esercizi unilaterali richiedono cautela.
- Gli esercizi senza identità storica affidabile non vengono accoppiati automaticamente alle varianti similari. Le informazioni non registrate (es. sonno, RIR reale e tecnica) non sono inventate.
- L'audit locale è un sistema di regole esplicite, non un'AI biomeccanica che valuta automaticamente i video. La revisione AI è volontaria e passa per un servizio esterno.
- **La funzione licenze NON è stata implementata**: è oggetto di sola analisi tecnica.

## Aggiornamento
1. Esporta un backup completo JSON della 3.2.3 e conservalo fuori dal telefono.
2. Sostituisci **tutti** i file presenti nella root del repository GitHub Pages con i file di questo archivio.
3. Verifica una settimana e un mese di storico, e prova una revisione con una proposta selezionata in una scheda di test.
4. La PWA non offre ancora allarmi nativi affidabili a schermo bloccato.

## Verifiche eseguite
- Sintassi JavaScript Node --check.
- Test isolati con dati fittizi: intervalli calendario, conteggi, comparabilità, suggerimenti, esportazione e approvazione delle modifiche.
- Verifica ZIP e struttura manifest/service worker.
- Da collaudare: tutti i flussi end-to-end su Samsung Internet/iOS, dati di utenti reali e aggiornamento service worker dal sito pubblicato.
