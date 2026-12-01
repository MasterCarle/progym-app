# proGYM 3.2.3 — Storico giornata, unilaterali e controllo scheda

- Correzione del recupero della seduta **completata oggi** anche per lo stesso ID esercizio, senza includere la sessione incompleta.
- Flag esplicito **unilateral** per esercizio nella scheda JSON/editor; ogni serie registra il minimo di ripetizioni tra i due lati. Le serie esistenti non vengono convertite o sovrascritte.
- Prompt generatore JSON aggiornato per includere unilateral true/false.
- Controllo orientativo del programma: serie dirette per muscolo, range e recuperi; **non** verifica automaticamente biomeccanica reale, RIR o sicurezza degli esercizi.
- Allineamento su smartphone del testo introduttivo del cronometro.

## Aggiornamento
1. Esporta il backup completo dalla versione attuale; conserva una copia fuori dal telefono.
2. Sostituisci **tutti** i file dello ZIP in GitHub Pages.
3. Verifica sullo stesso giorno una seduta completata, poi un cambio scheda senza attendere la mezzanotte.
4. Apri **Scheda → Modifica e riordina** per attivare Unilaterale dove necessario.
5. Apri **Scheda → Analizza scheda** per i controlli orientativi.

**Nota:** l'app rimane una PWA: il timer di recupero non può garantire notifiche native a schermo bloccato.
