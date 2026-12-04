/**
 * Multiple-choice questions for the open classroom, in Spanish and English.
 *
 * lessons: one check question per lesson, in lesson order. The correct option goes FIRST;
 *          build-quiz.ts shuffles the options.
 * module:  options for each of the 5 self-check questions of the student guide, in order
 *          (correct option first). The question and its explanation come from the guide.
 */

export interface Choice { q: string; o: string[]; e: string }
export interface ModuleQuestions {
  lessons: { es: Choice; en: Choice }[];
  module: { es: string[]; en: string[] }[];
}

export const QUESTIONS: Record<'cubo' | 'ai', Record<string, ModuleQuestions>> = {
  "cubo": {
    "F1": {
      "lessons": [
        {
          "es": {
            "q": "¿Qué pasa en el Build Sprint si tu equipo saca buena nota pero tú no puedes explicar lo que entregaste?",
            "o": [
              "No avanzas: necesitas al menos 60/100 en la nota individual",
              "Avanzas, porque el 60 % de la nota es del equipo",
              "Avanzas si usaste IA y lo declaras",
              "Repites solo el módulo F1"
            ],
            "e": "La nota combina 60 % del equipo y 40 % individual; además de 70/100 final, necesitas al menos 60/100 individual. Un buen equipo no te salva."
          },
          "en": {
            "q": "What happens in the Build Sprint if your team scores well but you cannot explain what you delivered?",
            "o": [
              "You don't advance: you need at least 60/100 on the individual score",
              "You advance, because 60% of the grade is the team's",
              "You advance if you used AI and declared it",
              "You only repeat module F1"
            ],
            "e": "The grade is 60% team and 40% individual; besides a 70/100 final grade, you need at least 60/100 individually. A good team won't save you."
          }
        },
        {
          "es": {
            "q": "¿Cuál era el problema central del dinero digital antes de Bitcoin?",
            "o": [
              "El doble gasto: copiar información no cuesta nada",
              "La falta de computadoras conectadas",
              "Que no existía la criptografía",
              "Que el oro era demasiado escaso"
            ],
            "e": "Como copiar datos es gratis, hacía falta un intermediario que evitara gastar dos veces la misma moneda. Bitcoin lo resuelve sin intermediario."
          },
          "en": {
            "q": "What was the central problem of digital money before Bitcoin?",
            "o": [
              "Double spending: copying information costs nothing",
              "A lack of connected computers",
              "Cryptography did not exist",
              "Gold was too scarce"
            ],
            "e": "Because copying data is free, an intermediary was needed to stop the same coin being spent twice. Bitcoin solves it without one."
          }
        },
        {
          "es": {
            "q": "¿De dónde viene la seguridad de Bitcoin?",
            "o": [
              "De que cada nodo verifica por su cuenta cada transacción y bloque",
              "De un servidor central muy protegido",
              "De que los mineros son empresas reguladas",
              "De que el código es secreto"
            ],
            "e": "Miles de nodos guardan una copia y verifican todo. No hay servidor principal que apagar ni a quién tener que creerle."
          },
          "en": {
            "q": "Where does Bitcoin's security come from?",
            "o": [
              "Every node independently verifies each transaction and block",
              "A heavily protected central server",
              "Miners being regulated companies",
              "The code being secret"
            ],
            "e": "Thousands of nodes keep a copy and verify everything. There is no main server to shut down and no one you have to trust."
          }
        },
        {
          "es": {
            "q": "¿Cuál es la mejor forma de responder a una afirmación sobre Bitcoin?",
            "o": [
              "Evaluarla con fuentes, datos y la mejor contraevidencia",
              "Defender siempre a Bitcoin",
              "Repetir lo que dicen los titulares",
              "Ignorarla si viene de un crítico"
            ],
            "e": "Tu trabajo es separar lo que dice la evidencia de lo que no. Reconocer los límites reales de Bitcoin te hace más creíble."
          },
          "en": {
            "q": "What is the best way to respond to a claim about Bitcoin?",
            "o": [
              "Assess it with sources, data and the best counter-evidence",
              "Always defend Bitcoin",
              "Repeat what the headlines say",
              "Ignore it if it comes from a critic"
            ],
            "e": "Your job is to separate what the evidence says from what it doesn't. Acknowledging Bitcoin's real limits makes you more credible."
          }
        },
        {
          "es": {
            "q": "Si hay dos versiones de la cadena compitiendo, ¿cuál siguen los nodos?",
            "o": [
              "La que tiene más trabajo acumulado",
              "La que tiene más bloques, sin importar el trabajo",
              "La que propone el minero más grande",
              "La que llegó primero a cada nodo, para siempre"
            ],
            "e": "La cadena válida es la de mayor trabajo acumulado. Cada bloque encima del tuyo es una confirmación más."
          },
          "en": {
            "q": "If two versions of the chain compete, which one do nodes follow?",
            "o": [
              "The one with the most accumulated work",
              "The one with the most blocks, regardless of work",
              "The one proposed by the largest miner",
              "Whichever reached each node first, forever"
            ],
            "e": "The valid chain is the one with the most accumulated work. Each block on top of yours is one more confirmation."
          }
        },
        {
          "es": {
            "q": "¿Quién decide finalmente si un cambio a las reglas de Bitcoin se adopta?",
            "o": [
              "Los nodos, al elegir qué software ejecutan",
              "Los desarrolladores de Bitcoin Core",
              "Una votación de los mineros",
              "El autor del BIP"
            ],
            "e": "Nadie puede imponer un cambio. Los BIPs dejan registro público de cada propuesta, pero cada nodo decide qué software corre."
          },
          "en": {
            "q": "Who ultimately decides whether a change to Bitcoin's rules is adopted?",
            "o": [
              "Nodes, by choosing which software they run",
              "The Bitcoin Core developers",
              "A vote among miners",
              "The BIP's author"
            ],
            "e": "No one can impose a change. BIPs keep a public record of each proposal, but every node decides what software it runs."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Gastar dos veces la misma unidad de dinero digital",
            "Pagar dos comisiones por una transacción",
            "Tener dos billeteras con el mismo saldo",
            "Enviar un pago a dos direcciones a la vez"
          ],
          "en": [
            "Spending the same unit of digital money twice",
            "Paying two fees for one transaction",
            "Having two wallets with the same balance",
            "Sending one payment to two addresses at once"
          ]
        },
        {
          "es": [
            "Cada 210,000 bloques, unos cuatro años",
            "Cada año",
            "Cada 2016 bloques, unas dos semanas",
            "Cuando lo deciden los mineros"
          ],
          "en": [
            "Every 210,000 blocks, about four years",
            "Every year",
            "Every 2,016 blocks, about two weeks",
            "Whenever miners decide"
          ]
        },
        {
          "es": [
            "Donde cada nodo guarda transacciones válidas que aún no entran en un bloque",
            "La billetera donde se guardan las llaves",
            "El último bloque minado",
            "Una lista de transacciones rechazadas"
          ],
          "en": [
            "Where each node keeps valid transactions not yet in a block",
            "The wallet where keys are stored",
            "The most recently mined block",
            "A list of rejected transactions"
          ]
        },
        {
          "es": [
            "El soft fork restringe reglas y es compatible; el hard fork las cambia de forma incompatible",
            "El soft fork es opcional y el hard fork obligatorio para los mineros",
            "El hard fork solo cambia la billetera",
            "No hay diferencia: son dos nombres para lo mismo"
          ],
          "en": [
            "A soft fork tightens rules and stays compatible; a hard fork changes them incompatibly",
            "A soft fork is optional and a hard fork is mandatory for miners",
            "A hard fork only changes the wallet",
            "No difference: they're two names for the same thing"
          ]
        },
        {
          "es": [
            "La que acumule más trabajo cuando se mine el siguiente bloque",
            "La del minero que tenga más equipos",
            "Las dos para siempre",
            "La que tenga más transacciones"
          ],
          "en": [
            "Whichever accumulates more work when the next block is mined",
            "The one from the miner with more machines",
            "Both, forever",
            "The one with more transactions"
          ]
        }
      ]
    },
    "F2": {
      "lessons": [
        {
          "es": {
            "q": "¿Qué regla nunca se rompe con la frase semilla?",
            "o": [
              "Nunca se digitaliza ni se comparte",
              "Se guarda en una foto en el celular por si acaso",
              "Se envía al soporte técnico si pierdes acceso",
              "Se escribe en un correo para tenerla en la nube"
            ],
            "e": "Quien controla la llave controla los fondos. La frase semilla es la llave: no va a ninguna pantalla, nube ni persona."
          },
          "en": {
            "q": "Which rule is never broken with a seed phrase?",
            "o": [
              "It is never digitized or shared",
              "Keep a photo of it on your phone just in case",
              "Send it to support if you lose access",
              "Email it to yourself so it's in the cloud"
            ],
            "e": "Whoever controls the key controls the funds. The seed phrase is the key: it never goes on a screen, a cloud or to a person."
          }
        },
        {
          "es": {
            "q": "¿Qué significa que Bitcoin sea de código abierto?",
            "o": [
              "Que cualquiera puede verificar el código, no que cualquiera puede cambiar la red",
              "Que cualquiera puede cambiar las reglas de la red",
              "Que el código es gratis pero secreto",
              "Que solo los mineros pueden leerlo"
            ],
            "e": "El código es público para estudiarlo, modificarlo y redistribuirlo, pero cambiar la red exige que los nodos adopten ese cambio."
          },
          "en": {
            "q": "What does it mean that Bitcoin is open source?",
            "o": [
              "Anyone can verify the code, not that anyone can change the network",
              "Anyone can change the network's rules",
              "The code is free but secret",
              "Only miners can read it"
            ],
            "e": "The code is public to study, modify and redistribute, but changing the network requires nodes to adopt the change."
          }
        },
        {
          "es": {
            "q": "¿Qué relación hay entre la llave privada y la pública?",
            "o": [
              "De la privada se obtiene la pública, pero nunca al revés",
              "De la pública se puede calcular la privada",
              "Son la misma llave con dos nombres",
              "La pública se elige al azar y no tiene relación"
            ],
            "e": "La llave pública y las direcciones se derivan de la privada. El camino inverso es computacionalmente imposible."
          },
          "en": {
            "q": "How are the private key and the public key related?",
            "o": [
              "The public key is derived from the private key, never the reverse",
              "The private key can be computed from the public key",
              "They are the same key with two names",
              "The public key is random and unrelated"
            ],
            "e": "The public key and addresses are derived from the private key. The reverse path is computationally infeasible."
          }
        },
        {
          "es": {
            "q": "Un minero muy grande produce un bloque que rompe una regla. ¿Qué pasa?",
            "o": [
              "Los nodos completos lo rechazan y no cobra la recompensa",
              "Se acepta porque tiene más poder de cómputo",
              "Los desarrolladores votan si se acepta",
              "Se acepta si paga una multa"
            ],
            "e": "Los mineros producen bloques, pero los nodos deciden si son válidos. Un bloque inválido no cobra recompensa."
          },
          "en": {
            "q": "A very large miner produces a block that breaks a rule. What happens?",
            "o": [
              "Full nodes reject it and it earns no reward",
              "It's accepted because of its hash power",
              "Developers vote on whether to accept it",
              "It's accepted if the miner pays a fine"
            ],
            "e": "Miners produce blocks, but nodes decide whether they are valid. An invalid block earns no reward."
          }
        },
        {
          "es": {
            "q": "¿Qué mantiene el ritmo de un bloque cada diez minutos aunque entren más mineros?",
            "o": [
              "El ajuste de dificultad cada 2016 bloques",
              "Un reloj central de la red",
              "Los mineros se turnan por acuerdo",
              "El halving cada cuatro años"
            ],
            "e": "Cada 2016 bloques la red ajusta la dificultad para que, en promedio, salga un bloque cada diez minutos."
          },
          "en": {
            "q": "What keeps blocks coming every ten minutes even when more miners join?",
            "o": [
              "The difficulty adjustment every 2,016 blocks",
              "A central network clock",
              "Miners take turns by agreement",
              "The halving every four years"
            ],
            "e": "Every 2,016 blocks the network adjusts difficulty so that, on average, one block is found every ten minutes."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Activos, adversarios, riesgos y mitigaciones",
            "Solo la lista de contraseñas",
            "El saldo de cada billetera",
            "Las comisiones de cada transacción"
          ],
          "en": [
            "Assets, adversaries, risks and mitigations",
            "Only the list of passwords",
            "The balance of each wallet",
            "The fees of each transaction"
          ]
        },
        {
          "es": [
            "MIT permite reutilizar casi sin condiciones; GPL exige compartir las obras derivadas con la misma licencia",
            "MIT es de pago y GPL es gratis",
            "GPL permite cerrar el código y MIT no",
            "No hay diferencia práctica"
          ],
          "en": [
            "MIT allows reuse with almost no conditions; GPL requires derivatives to use the same license",
            "MIT is paid and GPL is free",
            "GPL allows closing the code and MIT doesn't",
            "There's no practical difference"
          ]
        },
        {
          "es": [
            "Por el efecto avalancha de las funciones hash criptográficas",
            "Porque el hash se calcula al azar",
            "Porque el hash incluye la fecha y hora",
            "Porque los mineros lo modifican"
          ],
          "en": [
            "Because of the avalanche effect of cryptographic hash functions",
            "Because the hash is computed randomly",
            "Because the hash includes the date and time",
            "Because miners modify it"
          ]
        },
        {
          "es": [
            "Los nodos completos",
            "Los mineros",
            "Los desarrolladores",
            "Las casas de cambio"
          ],
          "en": [
            "Full nodes",
            "Miners",
            "Developers",
            "Exchanges"
          ]
        },
        {
          "es": [
            "Cada 2016 bloques, para mantener un bloque cada diez minutos",
            "Cada 210,000 bloques, para reducir la emisión",
            "Cada día, para bajar las comisiones",
            "Cuando un minero lo solicita"
          ],
          "en": [
            "Every 2,016 blocks, to keep one block every ten minutes",
            "Every 210,000 blocks, to cut issuance",
            "Every day, to lower fees",
            "When a miner requests it"
          ]
        }
      ]
    },
    "F3": {
      "lessons": [
        {
          "es": {
            "q": "¿Por qué la descarga inicial de bloques (IBD) es lenta?",
            "o": [
              "Porque el nodo verifica cada bloque desde 2009 antes de aceptarlo",
              "Porque los servidores de Bitcoin limitan la velocidad",
              "Porque solo se puede descargar de noche",
              "Porque los mineros cobran por cada bloque"
            ],
            "e": "Correr tu propio nodo es verificar sin confiar en nadie, y eso implica comprobar toda la historia."
          },
          "en": {
            "q": "Why is the initial block download (IBD) slow?",
            "o": [
              "The node verifies every block since 2009 before accepting it",
              "Bitcoin servers throttle the speed",
              "It can only download at night",
              "Miners charge for each block"
            ],
            "e": "Running your own node means verifying without trusting anyone, which means checking the whole history."
          }
        },
        {
          "es": {
            "q": "Tienes un UTXO de 0.6 BTC y pagas 0.5. ¿Qué pasa con el resto?",
            "o": [
              "Gastas el UTXO entero: el resto vuelve como cambio y lo no asignado es la comisión",
              "Se queda 0.1 BTC dentro del UTXO original",
              "El receptor recibe los 0.6 BTC",
              "La red te devuelve el sobrante al día siguiente"
            ],
            "e": "Los UTXO se gastan completos. Entradas − salidas = comisión."
          },
          "en": {
            "q": "You have a 0.6 BTC UTXO and pay 0.5. What happens to the rest?",
            "o": [
              "You spend the whole UTXO: the rest returns as change and anything unassigned is the fee",
              "0.1 BTC stays inside the original UTXO",
              "The receiver gets all 0.6 BTC",
              "The network refunds the remainder the next day"
            ],
            "e": "UTXOs are spent whole. Inputs − outputs = fee."
          }
        },
        {
          "es": {
            "q": "¿Qué red usarás en los ejercicios y por qué?",
            "o": [
              "regtest: una red privada donde tú minas los bloques al instante",
              "mainnet: porque es la red real",
              "testnet: porque es más rápida que regtest",
              "signet: porque no necesita nodo"
            ],
            "e": "En regtest controlas la red completa: es ideal para aprender sin riesgo. Polar la corre por ti con Docker."
          },
          "en": {
            "q": "Which network will you use in the exercises, and why?",
            "o": [
              "regtest: a private network where you mine blocks instantly",
              "mainnet: because it's the real network",
              "testnet: because it's faster than regtest",
              "signet: because it needs no node"
            ],
            "e": "In regtest you control the whole network: ideal for learning without risk. Polar runs it for you with Docker."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Una salida de transacción no gastada, bloqueada por una condición",
            "Una cuenta bancaria dentro de Bitcoin",
            "Un tipo de minero",
            "Una dirección reutilizable"
          ],
          "en": [
            "An unspent transaction output, locked by a condition",
            "A bank account inside Bitcoin",
            "A type of miner",
            "A reusable address"
          ]
        },
        {
          "es": [
            "Es la comisión del minero",
            "Se pierde para siempre",
            "Vuelve al emisor como cambio automáticamente",
            "Se suma a la recompensa del siguiente halving"
          ],
          "en": [
            "It's the miner's fee",
            "It's lost forever",
            "It automatically returns to the sender as change",
            "It's added to the next halving's reward"
          ]
        },
        {
          "es": [
            "Todas las transacciones del bloque en un solo hash",
            "El saldo de todas las billeteras",
            "La dificultad actual de la red",
            "La lista de nodos conectados"
          ],
          "en": [
            "All the block's transactions in a single hash",
            "The balance of every wallet",
            "The network's current difficulty",
            "The list of connected nodes"
          ]
        },
        {
          "es": [
            "Porque las recompensas coinbase maduran tras 100 confirmaciones",
            "Porque regtest exige 101 usuarios",
            "Porque así se activa la billetera",
            "Porque es el límite de bloques por día"
          ],
          "en": [
            "Because coinbase rewards mature after 100 confirmations",
            "Because regtest requires 101 users",
            "Because that activates the wallet",
            "Because it's the daily block limit"
          ]
        },
        {
          "es": [
            "bitcoind es el nodo; bitcoin-cli le envía órdenes por RPC",
            "bitcoind es la billetera y bitcoin-cli el minero",
            "Son dos nombres del mismo programa",
            "bitcoin-cli corre el nodo y bitcoind lo apaga"
          ],
          "en": [
            "bitcoind is the node; bitcoin-cli sends it commands over RPC",
            "bitcoind is the wallet and bitcoin-cli the miner",
            "They're two names for the same program",
            "bitcoin-cli runs the node and bitcoind stops it"
          ]
        }
      ]
    },
    "F4": {
      "lessons": [
        {
          "es": {
            "q": "¿Qué partes de la vida de un canal tocan la cadena de Bitcoin?",
            "o": [
              "Solo la apertura y el cierre",
              "Cada pago dentro del canal",
              "Solo los pagos mayores a 1 BTC",
              "Ninguna: Lightning no usa la cadena"
            ],
            "e": "Los pagos intermedios son nuevas versiones firmadas del reparto de saldos, fuera de la cadena y en milisegundos."
          },
          "en": {
            "q": "Which parts of a channel's life touch the Bitcoin chain?",
            "o": [
              "Only opening and closing",
              "Every payment inside the channel",
              "Only payments above 1 BTC",
              "None: Lightning doesn't use the chain"
            ],
            "e": "Payments in between are new signed versions of the balance split, off-chain and in milliseconds."
          }
        },
        {
          "es": {
            "q": "En un HTLC, ¿por qué el intermediario no puede quedarse con el pago?",
            "o": [
              "Porque solo cobra si presenta el secreto R, que obtiene al entregar el pago",
              "Porque la red lo multa si lo intenta",
              "Porque el pago va cifrado y no lo ve",
              "Porque los intermediarios son nodos verificados"
            ],
            "e": "El hash bloquea, el secreto libera y el timelock devuelve si algo falla: el pago es atómico."
          },
          "en": {
            "q": "In an HTLC, why can't the intermediary keep the payment?",
            "o": [
              "It only gets paid by presenting secret R, which it obtains by delivering the payment",
              "The network fines it if it tries",
              "The payment is encrypted so it can't see it",
              "Intermediaries are verified nodes"
            ],
            "e": "The hash locks, the secret releases and the timelock refunds if something fails: the payment is atomic."
          }
        },
        {
          "es": {
            "q": "¿Qué permiten las especificaciones BOLT?",
            "o": [
              "Que nodos de distintas implementaciones se paguen entre sí",
              "Que un solo programa controle Lightning",
              "Que las facturas se usen muchas veces",
              "Que Lightning funcione sin Bitcoin"
            ],
            "e": "Lightning es un protocolo con varias implementaciones; las BOLT definen mensajes, canales, enrutamiento y facturas comunes."
          },
          "en": {
            "q": "What do the BOLT specifications enable?",
            "o": [
              "Nodes from different implementations paying each other",
              "A single program controlling Lightning",
              "Invoices being reused many times",
              "Lightning working without Bitcoin"
            ],
            "e": "Lightning is one protocol with several implementations; BOLTs define common messages, channels, routing and invoices."
          }
        },
        {
          "es": {
            "q": "¿Qué tienen en común LND y Core Lightning?",
            "o": [
              "Hablan el mismo protocolo, con herramientas distintas",
              "Los dos están escritos en Go",
              "Los dos se controlan con lncli",
              "Solo funcionan en mainnet"
            ],
            "e": "LND (Go, lncli) y Core Lightning (C, lightning-cli) siguen las mismas BOLT. Polar te deja probar ambas."
          },
          "en": {
            "q": "What do LND and Core Lightning have in common?",
            "o": [
              "They speak the same protocol with different tools",
              "Both are written in Go",
              "Both are controlled with lncli",
              "They only run on mainnet"
            ],
            "e": "LND (Go, lncli) and Core Lightning (C, lightning-cli) follow the same BOLTs. Polar lets you try both."
          }
        }
      ],
      "module": [
        {
          "es": [
            "La apertura y el cierre",
            "Cada pago",
            "Solo el primer pago",
            "Ninguna"
          ],
          "en": [
            "Opening and closing",
            "Every payment",
            "Only the first payment",
            "None"
          ]
        },
        {
          "es": [
            "La revocación: la otra parte puede reclamar todos los fondos como castigo",
            "Un árbitro de la red",
            "El límite de tiempo de la factura",
            "La comisión del canal"
          ],
          "en": [
            "Revocation: the other party can claim all funds as a penalty",
            "A network arbitrator",
            "The invoice's expiry time",
            "The channel fee"
          ]
        },
        {
          "es": [
            "Lo libera presentar el secreto R; lo devuelve que venza el timelock",
            "Lo libera el minero; lo devuelve el banco",
            "Lo libera la firma del receptor; lo devuelve un reembolso manual",
            "Lo libera un hash nuevo; lo devuelve la comisión"
          ],
          "en": [
            "Presenting secret R releases it; the timelock expiring refunds it",
            "The miner releases it; the bank refunds it",
            "The receiver's signature releases it; a manual refund returns it",
            "A new hash releases it; the fee refunds it"
          ]
        },
        {
          "es": [
            "Definir un protocolo común entre implementaciones",
            "Minar bloques de Lightning",
            "Guardar las llaves privadas",
            "Calcular la dificultad de la red"
          ],
          "en": [
            "Defining a common protocol across implementations",
            "Mining Lightning blocks",
            "Storing private keys",
            "Computing network difficulty"
          ]
        },
        {
          "es": [
            "LND con lncli y Core Lightning con lightning-cli",
            "LND con bitcoin-cli y LNbits con lncli",
            "Polar con docker y LND con ots",
            "Core Lightning con lncli y LND con lightning-cli"
          ],
          "en": [
            "LND with lncli and Core Lightning with lightning-cli",
            "LND with bitcoin-cli and LNbits with lncli",
            "Polar with docker and LND with ots",
            "Core Lightning with lncli and LND with lightning-cli"
          ]
        }
      ]
    },
    "F5": {
      "lessons": [
        {
          "es": {
            "q": "Un comercio nuevo abre un canal con su propio saldo. ¿Qué le falta para cobrar?",
            "o": [
              "Liquidez entrante: saldo del otro lado del canal",
              "Liquidez saliente: más saldo de su lado",
              "Un nodo de minería",
              "Una factura BOLT 12"
            ],
            "e": "Para enviar necesitas saldo de tu lado; para recibir, saldo del otro lado del canal."
          },
          "en": {
            "q": "A new shop opens a channel with its own balance. What does it lack to get paid?",
            "o": [
              "Inbound liquidity: balance on the other side of the channel",
              "Outbound liquidity: more balance on its side",
              "A mining node",
              "A BOLT 12 invoice"
            ],
            "e": "To send you need balance on your side; to receive, balance on the other side of the channel."
          }
        },
        {
          "es": {
            "q": "¿Qué llave de LNbits nunca debe ir en el código del navegador?",
            "o": [
              "La llave de administrador, porque también puede pagar",
              "La llave de factura, porque crea cobros",
              "Ninguna, las dos son públicas",
              "La dirección del nodo"
            ],
            "e": "La llave de factura solo consulta y crea cobros; la de administrador puede enviar pagos: trátala como una contraseña."
          },
          "en": {
            "q": "Which LNbits key must never be in browser code?",
            "o": [
              "The admin key, because it can also pay",
              "The invoice key, because it creates invoices",
              "Neither, both are public",
              "The node's address"
            ],
            "e": "The invoice key only reads and creates invoices; the admin key can send payments, so treat it like a password."
          }
        },
        {
          "es": {
            "q": "¿Qué problema atacan el splicing y el financiamiento dual?",
            "o": [
              "La liquidez de los canales",
              "La privacidad de las facturas",
              "El consumo de energía de la minería",
              "La velocidad de la IBD"
            ],
            "e": "Splicing agrega o retira fondos sin cerrar el canal; el financiamiento dual da liquidez a ambos lados desde el inicio."
          },
          "en": {
            "q": "Which problem do splicing and dual funding address?",
            "o": [
              "Channel liquidity",
              "Invoice privacy",
              "Mining energy use",
              "IBD speed"
            ],
            "e": "Splicing adds or removes funds without closing the channel; dual funding gives both sides liquidity from the start."
          }
        },
        {
          "es": {
            "q": "Para un producto, ¿qué debería ver el usuario al pagar con Lightning?",
            "o": [
              "Solo “pagar” y “recibido”: la app oculta el protocolo",
              "Los hashes y canales usados",
              "La ruta completa del pago",
              "La factura BOLT 11 en texto"
            ],
            "e": "LNURL, Lightning Address y las APIs esconden la complejidad: la buena abstracción es parte del producto."
          },
          "en": {
            "q": "For a product, what should the user see when paying with Lightning?",
            "o": [
              "Just “pay” and “received”: the app hides the protocol",
              "The hashes and channels used",
              "The full payment route",
              "The BOLT 11 invoice text"
            ],
            "e": "LNURL, Lightning Address and APIs hide the complexity: good abstraction is part of the product."
          }
        }
      ],
      "module": [
        {
          "es": [
            "El saldo del otro lado de sus canales, que le permite recibir",
            "El saldo que tiene para enviar",
            "El dinero que entra a su banco",
            "Las comisiones que cobra"
          ],
          "en": [
            "The balance on the other side of its channels, which lets it receive",
            "The balance it has to send",
            "Money entering its bank",
            "The fees it charges"
          ]
        },
        {
          "es": [
            "Agregar o retirar fondos de un canal abierto sin cerrarlo",
            "Dividir un pago en varias rutas",
            "Unir dos nodos en uno",
            "Cerrar todos los canales a la vez"
          ],
          "en": [
            "Adding or removing funds from an open channel without closing it",
            "Splitting a payment across routes",
            "Merging two nodes into one",
            "Closing all channels at once"
          ]
        },
        {
          "es": [
            "La de factura consulta y cobra; la de administrador además paga",
            "La de administrador solo lee",
            "Las dos pueden pagar igual",
            "La de factura sirve para entrar al nodo"
          ],
          "en": [
            "The invoice key reads and charges; the admin key can also pay",
            "The admin key is read-only",
            "Both can pay equally",
            "The invoice key is for logging into the node"
          ]
        },
        {
          "es": [
            "Combinar entradas de varias personas para dificultar el rastreo",
            "Unir dos blockchains",
            "Pagar menos comisión",
            "Acelerar la confirmación"
          ],
          "en": [
            "Combining several people's inputs to make tracing harder",
            "Joining two blockchains",
            "Paying a lower fee",
            "Speeding up confirmation"
          ]
        },
        {
          "es": [
            "Es reutilizable y genera una factura nueva en cada pago",
            "Es más privada porque no usa Lightning",
            "No necesita conexión a internet",
            "Solo funciona en regtest"
          ],
          "en": [
            "It's reusable and generates a new invoice for every payment",
            "It's more private because it doesn't use Lightning",
            "It needs no internet connection",
            "It only works in regtest"
          ]
        }
      ]
    }
  },
  "ai": {
    "F1": {
      "lessons": [
        {
          "es": {
            "q": "¿Qué tres ingredientes explican el salto reciente de la IA?",
            "o": [
              "Datos, cómputo (GPUs) y algoritmos como el Transformer",
              "Robots, internet y teléfonos",
              "Leyes nuevas, inversión y publicidad",
              "Más programadores, más horas y más oficinas"
            ],
            "e": "Los tres llegaron juntos: datos de internet, GPUs y la arquitectura Transformer (2017)."
          },
          "en": {
            "q": "Which three ingredients explain AI's recent leap?",
            "o": [
              "Data, compute (GPUs) and algorithms like the Transformer",
              "Robots, the internet and phones",
              "New laws, investment and advertising",
              "More programmers, more hours and more offices"
            ],
            "e": "All three arrived together: internet data, GPUs and the Transformer architecture (2017)."
          }
        },
        {
          "es": {
            "q": "El filtro de spam de tu correo es un ejemplo de…",
            "o": [
              "Clasificación",
              "Recomendación",
              "Generación de lenguaje",
              "Predicción de demanda"
            ],
            "e": "Casi todo sistema de IA recomienda, clasifica, percibe, genera lenguaje o predice. El spam se clasifica."
          },
          "en": {
            "q": "Your email's spam filter is an example of…",
            "o": [
              "Classification",
              "Recommendation",
              "Language generation",
              "Demand forecasting"
            ],
            "e": "Almost every AI system recommends, classifies, perceives, generates language or predicts. Spam is classified."
          }
        },
        {
          "es": {
            "q": "Un modelo cita con total seguridad una ley que no existe. ¿Qué es esto?",
            "o": [
              "Una alucinación: fluidez no es exactitud",
              "Un error de internet",
              "Información desactualizada",
              "Un sesgo de los datos"
            ],
            "e": "El modelo genera el texto más probable, no consulta hechos. Verifica siempre lo que importa."
          },
          "en": {
            "q": "A model confidently cites a law that doesn't exist. What is this?",
            "o": [
              "A hallucination: fluency isn't accuracy",
              "An internet error",
              "Outdated information",
              "Data bias"
            ],
            "e": "The model generates the most likely text; it doesn't look up facts. Always verify what matters."
          }
        },
        {
          "es": {
            "q": "“Los ciudadanos se quejan de que el trámite tarda.” ¿Qué es esto?",
            "o": [
              "Un síntoma: hay que buscar la causa antes de elegir tecnología",
              "La causa raíz del problema",
              "La solución del proyecto",
              "Un requisito técnico"
            ],
            "e": "Primero el problema, después la tecnología. Los cinco porqués y el árbol de problemas ayudan a llegar a la causa."
          },
          "en": {
            "q": "“Citizens complain that the procedure takes too long.” What is this?",
            "o": [
              "A symptom: find the cause before choosing technology",
              "The root cause of the problem",
              "The project's solution",
              "A technical requirement"
            ],
            "e": "Problem first, technology second. The five whys and the problem tree help you reach the cause."
          }
        },
        {
          "es": {
            "q": "¿Qué pregunta haría un constructor en vez de “¿qué prompt uso?”?",
            "o": [
              "¿Qué entra, qué sale y cómo sé que está bien?",
              "¿Qué modelo es el más famoso?",
              "¿Cuántas palabras debe tener el prompt?",
              "¿Qué dijo el modelo la última vez?"
            ],
            "e": "Constructor = sistema + datos + medición + supervisión. Los criterios de calidad son parte del producto."
          },
          "en": {
            "q": "What would a builder ask instead of “which prompt should I use?”",
            "o": [
              "What goes in, what comes out, and how do I know it's right?",
              "Which model is the most famous?",
              "How many words should the prompt have?",
              "What did the model say last time?"
            ],
            "e": "Builder = system + data + measurement + oversight. Quality criteria are part of the product."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Datos, cómputo accesible (GPUs) y mejores algoritmos como el Transformer",
            "Robots, sensores y baterías",
            "Internet, redes sociales y teléfonos",
            "Leyes, inversión y talento"
          ],
          "en": [
            "Data, accessible compute (GPUs) and better algorithms like the Transformer",
            "Robots, sensors and batteries",
            "The internet, social media and phones",
            "Laws, investment and talent"
          ]
        },
        {
          "es": [
            "Una respuesta convincente pero falsa o sin respaldo",
            "Un error de conexión del servicio",
            "Una respuesta muy corta",
            "Un modelo que se niega a responder"
          ],
          "en": [
            "A convincing but false or unsupported answer",
            "A service connection error",
            "A very short answer",
            "A model refusing to answer"
          ]
        },
        {
          "es": [
            "Cuando una regla simple basta o un error grave no lo revisará nadie",
            "Cuando el problema es nuevo",
            "Cuando hay muchos datos",
            "Cuando el equipo es pequeño"
          ],
          "en": [
            "When a simple rule suffices or a serious error won't be reviewed",
            "When the problem is new",
            "When there's lots of data",
            "When the team is small"
          ]
        },
        {
          "es": [
            "El síntoma es lo visible; la causa es lo que, al corregirse, lo hace desaparecer",
            "Son lo mismo con otro nombre",
            "La causa es lo visible y el síntoma lo oculto",
            "El síntoma siempre es técnico"
          ],
          "en": [
            "The symptom is what's visible; the cause is what makes it disappear when fixed",
            "They're the same thing",
            "The cause is visible and the symptom hidden",
            "The symptom is always technical"
          ]
        },
        {
          "es": [
            "Diseña el sistema completo: datos, herramientas, medición, fallos y supervisión",
            "Escribe prompts más largos",
            "Usa siempre el modelo más grande",
            "Copia las respuestas más rápido"
          ],
          "en": [
            "Designs the whole system: data, tools, measurement, failures and oversight",
            "Writes longer prompts",
            "Always uses the biggest model",
            "Copies answers faster"
          ]
        }
      ]
    },
    "F2": {
      "lessons": [
        {
          "es": {
            "q": "¿Qué deberías definir antes de escribir un prompt?",
            "o": [
              "Cómo se verá una buena respuesta: formato, extensión y qué no incluir",
              "El modelo más caro disponible",
              "Cuántas veces lo vas a repetir",
              "Un saludo amable para el modelo"
            ],
            "e": "Un prompt es una especificación. Define el resultado, cambia una cosa a la vez y dale una salida honesta para cuando no sabe."
          },
          "en": {
            "q": "What should you define before writing a prompt?",
            "o": [
              "What a good answer looks like: format, length and what to leave out",
              "The most expensive model available",
              "How many times you'll repeat it",
              "A polite greeting for the model"
            ],
            "e": "A prompt is a specification. Define the result, change one thing at a time and give it an honest way out when it doesn't know."
          }
        },
        {
          "es": {
            "q": "Cambias solo el nombre de una persona en la entrada y la decisión del modelo cambia. ¿Qué prueba hiciste?",
            "o": [
              "Una prueba contrafactual de sesgo",
              "Una prueba de velocidad",
              "Un few-shot",
              "Una prueba de consistencia de formato"
            ],
            "e": "Cambiar un solo atributo es la prueba más simple y reveladora de sesgo. Sin casos de referencia no hay forma de medir calidad."
          },
          "en": {
            "q": "You change only a person's name in the input and the model's decision changes. What test did you run?",
            "o": [
              "A counterfactual bias test",
              "A speed test",
              "A few-shot",
              "A format-consistency test"
            ],
            "e": "Changing one attribute is the simplest, most revealing bias test. Without reference cases there's no way to measure quality."
          }
        },
        {
          "es": {
            "q": "En una sesión de ideación con IA, ¿qué parte decides tú?",
            "o": [
              "La decisión final, con criterios explícitos",
              "Generar las 20 ideas",
              "Agrupar las ideas por tema",
              "Escribir las críticas a cada idea"
            ],
            "e": "Divergir con IA, decidir con criterios humanos. “Lo sugirió el modelo” no es una razón en la defensa."
          },
          "en": {
            "q": "In an AI-assisted ideation session, which part do you decide?",
            "o": [
              "The final decision, with explicit criteria",
              "Generating the 20 ideas",
              "Grouping ideas by theme",
              "Writing critiques of each idea"
            ],
            "e": "Diverge with AI, decide with human criteria. “The model suggested it” is not a reason in your defense."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Rol y contexto, tarea, datos de entrada y formato de salida",
            "Saludo, tarea, despedida y firma",
            "Modelo, precio, idioma y fecha",
            "Título, resumen, conclusión e índice"
          ],
          "en": [
            "Role and context, task, input data and output format",
            "Greeting, task, farewell and signature",
            "Model, price, language and date",
            "Title, summary, conclusion and index"
          ]
        },
        {
          "es": [
            "Para saber qué cambio causó la mejora o el empeoramiento",
            "Para gastar menos tokens",
            "Porque el modelo solo acepta un cambio",
            "Para que el prompt sea más corto"
          ],
          "en": [
            "To know which change caused the improvement or decline",
            "To spend fewer tokens",
            "Because the model accepts only one change",
            "To keep the prompt shorter"
          ]
        },
        {
          "es": [
            "Repetir la entrada cambiando un solo atributo para ver si cambia la decisión",
            "Pedir al modelo que se evalúe a sí mismo",
            "Probar el modelo con datos falsos",
            "Comparar dos modelos distintos"
          ],
          "en": [
            "Repeating the input changing one attribute to see if the decision changes",
            "Asking the model to grade itself",
            "Testing the model with fake data",
            "Comparing two different models"
          ]
        },
        {
          "es": [
            "Incluir uno o pocos ejemplos resueltos en el prompt",
            "Hacer pocas preguntas al modelo",
            "Usar un modelo pequeño",
            "Entrenar el modelo con pocos datos"
          ],
          "en": [
            "Including one or a few solved examples in the prompt",
            "Asking the model few questions",
            "Using a small model",
            "Training the model with little data"
          ]
        },
        {
          "es": [
            "La decisión final",
            "La lluvia de ideas",
            "La agrupación de ideas",
            "Las críticas a cada idea"
          ],
          "en": [
            "The final decision",
            "The brainstorm",
            "Grouping ideas",
            "Critiquing each idea"
          ]
        }
      ]
    },
    "F3": {
      "lessons": [
        {
          "es": {
            "q": "¿Por qué un sesgo en un sistema de IA es más grave que en una persona?",
            "o": [
              "Porque se repite a una escala de miles de decisiones",
              "Porque los sistemas son ilegales",
              "Porque nadie puede detectarlo",
              "Porque solo ocurre con datos públicos"
            ],
            "e": "Un sistema influye en decisiones a una escala que ninguna persona alcanza. Equidad, privacidad, transparencia y responsabilidad aplican a todo sistema."
          },
          "en": {
            "q": "Why is bias in an AI system more serious than in one person?",
            "o": [
              "Because it repeats across thousands of decisions",
              "Because systems are illegal",
              "Because no one can detect it",
              "Because it only happens with public data"
            ],
            "e": "A system influences decisions at a scale no person reaches. Fairness, privacy, transparency and accountability apply to every system."
          }
        },
        {
          "es": {
            "q": "Antes de enviar un documento con datos personales a un modelo en la nube, ¿qué haces primero?",
            "o": [
              "Minimizar y anonimizar los datos",
              "Enviarlo completo para mejor contexto",
              "Pedirle al modelo que no lo guarde",
              "Convertirlo a PDF"
            ],
            "e": "Saber a dónde van los datos es la primera decisión de seguridad. Un modelo local, como los de Ollama, deja los datos en tu equipo."
          },
          "en": {
            "q": "Before sending a document with personal data to a cloud model, what do you do first?",
            "o": [
              "Minimize and anonymize the data",
              "Send it whole for better context",
              "Ask the model not to keep it",
              "Convert it to PDF"
            ],
            "e": "Knowing where the data goes is the first security decision. A local model, like Ollama's, keeps data on your machine."
          }
        },
        {
          "es": {
            "q": "¿Qué significa diseñar human-in-the-loop?",
            "o": [
              "Que una persona aprueba en puntos definidos del flujo y queda registro",
              "Que alguien revisa cuando tenga tiempo",
              "Que el sistema nunca actúa solo",
              "Que el usuario puede apagar el modelo"
            ],
            "e": "Es un control diseñado con criterios claros. Sin registro de entrada, salida, decisión, quién y cuándo, no hay auditoría."
          },
          "en": {
            "q": "What does designing human-in-the-loop mean?",
            "o": [
              "A person approves at defined points in the flow, with a record",
              "Someone reviews when they have time",
              "The system never acts on its own",
              "The user can switch the model off"
            ],
            "e": "It's a designed control with clear criteria. Without a record of input, output, decision, who and when, there's no audit."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Equidad, privacidad, transparencia y responsabilidad",
            "Velocidad, costo, precisión y escala",
            "Datos, cómputo, algoritmos y talento",
            "Diseño, desarrollo, pruebas y lanzamiento"
          ],
          "en": [
            "Fairness, privacy, transparency and accountability",
            "Speed, cost, accuracy and scale",
            "Data, compute, algorithms and talent",
            "Design, development, testing and launch"
          ]
        },
        {
          "es": [
            "Con el modelo local los datos no salen de tu equipo; en la nube viajan al proveedor",
            "El local es siempre más preciso",
            "En la nube los datos se borran al instante",
            "No hay diferencia en privacidad"
          ],
          "en": [
            "With a local model data stays on your machine; in the cloud it travels to the provider",
            "The local one is always more accurate",
            "In the cloud data is deleted instantly",
            "There's no privacy difference"
          ]
        },
        {
          "es": [
            "Reemplazar datos que identifican a una persona por marcadores o códigos",
            "Borrar todo el documento",
            "Cifrar el archivo con una contraseña",
            "Traducir el texto a otro idioma"
          ],
          "en": [
            "Replacing identifying data with placeholders or codes",
            "Deleting the whole document",
            "Encrypting the file with a password",
            "Translating the text to another language"
          ]
        },
        {
          "es": [
            "Entrada, propuesta del modelo, decisión humana, quién y cuándo",
            "Solo la respuesta final",
            "El nombre del modelo usado",
            "La velocidad de respuesta"
          ],
          "en": [
            "Input, model proposal, human decision, who and when",
            "Only the final answer",
            "The model's name",
            "Response speed"
          ]
        },
        {
          "es": [
            "Porque el servicio o sus condiciones pueden cambiar sin control de la institución",
            "Porque los proveedores son ilegales",
            "Porque siempre es más caro",
            "Porque los modelos no funcionan en español"
          ],
          "en": [
            "Because the service or its terms can change outside the institution's control",
            "Because providers are illegal",
            "Because it's always more expensive",
            "Because models don't work in Spanish"
          ]
        }
      ]
    },
    "F4": {
      "lessons": [
        {
          "es": {
            "q": "¿Qué pasa si un grupo de personas no está representado en los datos?",
            "o": [
              "El modelo no sabrá tratarlo bien",
              "El modelo lo aprende igual por inferencia",
              "No importa si el algoritmo es bueno",
              "El modelo se niega a funcionar"
            ],
            "e": "Calidad de datos antes que arquitectura del modelo: captura, limpieza, estructura, calidad y versionado."
          },
          "en": {
            "q": "What happens if a group of people isn't represented in the data?",
            "o": [
              "The model won't handle it well",
              "The model learns it anyway by inference",
              "It doesn't matter if the algorithm is good",
              "The model refuses to run"
            ],
            "e": "Data quality before model architecture: capture, cleaning, structure, quality and versioning."
          }
        },
        {
          "es": {
            "q": "Tu modelo acierta 99 % en entrenamiento y 70 % en prueba. ¿Qué pasa?",
            "o": [
              "Sobreajuste: memorizó los datos de entrenamiento",
              "Está perfecto: 99 % es excelente",
              "Los datos de prueba están mal",
              "Falta entrenarlo más con los mismos datos"
            ],
            "e": "Entrenamiento y prueba siempre separados. La matriz de confusión dice más que un solo porcentaje."
          },
          "en": {
            "q": "Your model scores 99% on training and 70% on test. What's happening?",
            "o": [
              "Overfitting: it memorized the training data",
              "It's perfect: 99% is excellent",
              "The test data is wrong",
              "It needs more training on the same data"
            ],
            "e": "Training and test are always separate. A confusion matrix tells you more than a single percentage."
          }
        },
        {
          "es": {
            "q": "¿Cómo aprende una red neuronal?",
            "o": [
              "Ajustando poco a poco sus pesos para reducir el error",
              "Copiando las imágenes que ve",
              "Siguiendo reglas que escribe un programador",
              "Buscando la respuesta en internet"
            ],
            "e": "Para la red, una imagen es una matriz de números; aprende patrones (bordes, formas, objetos) ajustando pesos."
          },
          "en": {
            "q": "How does a neural network learn?",
            "o": [
              "By gradually adjusting its weights to reduce error",
              "By copying the images it sees",
              "By following rules a programmer writes",
              "By searching the internet for the answer"
            ],
            "e": "To the network, an image is a matrix of numbers; it learns patterns (edges, shapes, objects) by adjusting weights."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Para medir con casos que el modelo no vio",
            "Para entrenar más rápido",
            "Porque así lo exige la ley",
            "Para usar menos memoria"
          ],
          "en": [
            "To measure with cases the model hasn't seen",
            "To train faster",
            "Because the law requires it",
            "To use less memory"
          ]
        },
        {
          "es": [
            "Memorizar el entrenamiento y generalizar mal; se nota si prueba rinde mucho peor",
            "Entrenar con demasiados datos",
            "Que el modelo tarde mucho en responder",
            "Que el modelo use muchas GPUs"
          ],
          "en": [
            "Memorizing training data and generalizing poorly; seen when test is much worse",
            "Training with too much data",
            "The model taking long to respond",
            "The model using many GPUs"
          ]
        },
        {
          "es": [
            "Cuántos casos de cada clase real se clasificaron en cada clase predicha",
            "La velocidad del modelo",
            "El costo por consulta",
            "Los datos de entrenamiento"
          ],
          "en": [
            "How many cases of each true class were predicted as each class",
            "The model's speed",
            "The cost per query",
            "The training data"
          ]
        },
        {
          "es": [
            "Duplicados, valores faltantes y formatos inconsistentes",
            "Demasiadas columnas, colores y fuentes",
            "Archivos grandes, lentos y caros",
            "Modelos, GPUs y licencias"
          ],
          "en": [
            "Duplicates, missing values and inconsistent formats",
            "Too many columns, colors and fonts",
            "Large, slow, expensive files",
            "Models, GPUs and licenses"
          ]
        },
        {
          "es": [
            "Como una matriz de números con el brillo de cada píxel",
            "Como un texto que describe la imagen",
            "Como un archivo comprimido",
            "Como un conjunto de colores con nombre"
          ],
          "en": [
            "As a matrix of numbers with each pixel's brightness",
            "As text describing the image",
            "As a compressed file",
            "As a set of named colors"
          ]
        }
      ]
    },
    "F5": {
      "lessons": [
        {
          "es": {
            "q": "¿Cómo hace un LLM para responder sobre los documentos de tu institución?",
            "o": [
              "Hay que dárselos en el contexto (RAG) o con herramientas",
              "Ya los conoce si son públicos",
              "Los busca solo en internet",
              "Los aprende al leer la pregunta"
            ],
            "e": "El conocimiento del modelo está congelado en su entrenamiento: tokens → vectores → atención → siguiente token."
          },
          "en": {
            "q": "How does an LLM answer questions about your institution's documents?",
            "o": [
              "You have to give them in the context (RAG) or through tools",
              "It already knows them if they're public",
              "It searches the internet on its own",
              "It learns them by reading the question"
            ],
            "e": "The model's knowledge is frozen at training: tokens → vectors → attention → next token."
          }
        },
        {
          "es": {
            "q": "¿De qué depende sobre todo la calidad de un sistema RAG?",
            "o": [
              "De la recuperación de los fragmentos correctos",
              "Del tamaño del modelo",
              "De la longitud de la pregunta",
              "Del color de la interfaz"
            ],
            "e": "RAG = indexar, recuperar, generar con citas. Si recupera mal, el modelo responde mal aunque sea muy capaz."
          },
          "en": {
            "q": "What does a RAG system's quality mostly depend on?",
            "o": [
              "Retrieving the right chunks",
              "The model's size",
              "The question's length",
              "The interface's color"
            ],
            "e": "RAG = index, retrieve, generate with citations. If retrieval is poor, even a capable model answers poorly."
          }
        },
        {
          "es": {
            "q": "¿Qué ventaja da MCP?",
            "o": [
              "Un contrato estándar: cualquier cliente compatible usa las herramientas del servidor",
              "Hace que el modelo sea más rápido",
              "Entrena el modelo con tus datos",
              "Elimina la necesidad de permisos"
            ],
            "e": "MCP separa al modelo de las herramientas. El servidor define qué puede hacerse y con qué permisos."
          },
          "en": {
            "q": "What advantage does MCP give?",
            "o": [
              "A standard contract: any compatible client can use the server's tools",
              "It makes the model faster",
              "It trains the model on your data",
              "It removes the need for permissions"
            ],
            "e": "MCP separates the model from the tools. The server defines what can be done and with what permissions."
          }
        },
        {
          "es": {
            "q": "¿Cómo sabes si un cambio en tu sistema lo mejoró?",
            "o": [
              "Corriendo un conjunto fijo de evaluación antes y después",
              "Si el equipo siente que responde mejor",
              "Si el modelo es más nuevo",
              "Si responde más rápido una vez"
            ],
            "e": "Diagrama primero: componentes, flujos y puntos de fallo. Sin evaluación fija no sabes si mejoraste o empeoraste."
          },
          "en": {
            "q": "How do you know whether a change improved your system?",
            "o": [
              "By running a fixed evaluation set before and after",
              "If the team feels it answers better",
              "If the model is newer",
              "If it answers faster once"
            ],
            "e": "Diagram first: components, flows and failure points. Without a fixed evaluation you can't tell better from worse."
          }
        },
        {
          "es": {
            "q": "¿Qué significa IA soberana?",
            "o": [
              "Poder elegir dónde y cómo corre la IA, con infraestructura, datos y talento propios",
              "No usar nunca servicios externos",
              "Que el Estado escriba todos los modelos",
              "Usar solo modelos en el celular"
            ],
            "e": "Dónde corre el modelo decide costo, privacidad y control. Soberanía es poder elegir, no aislarse."
          },
          "en": {
            "q": "What does sovereign AI mean?",
            "o": [
              "Being able to choose where and how AI runs, with your own infrastructure, data and talent",
              "Never using external services",
              "The state writing every model",
              "Only using on-device models"
            ],
            "e": "Where the model runs decides cost, privacy and control. Sovereignty means having a choice, not isolation."
          }
        }
      ],
      "module": [
        {
          "es": [
            "Un fragmento de texto; define cuánto cabe en el contexto y cuánto cuesta",
            "Una moneda para pagar el modelo",
            "Una contraseña de acceso a la API",
            "Una palabra completa en inglés"
          ],
          "en": [
            "A chunk of text; it sets what fits in context and what it costs",
            "A coin to pay the model",
            "An API access password",
            "A full English word"
          ]
        },
        {
          "es": [
            "Indexar, recuperar y generar con los fragmentos como contexto",
            "Preguntar, esperar y copiar",
            "Entrenar, probar y publicar",
            "Traducir, resumir y responder"
          ],
          "en": [
            "Index, retrieve and generate with the chunks as context",
            "Ask, wait and copy",
            "Train, test and publish",
            "Translate, summarize and answer"
          ]
        },
        {
          "es": [
            "Decide qué herramientas usar y en qué orden, en un ciclo",
            "Responde más rápido",
            "Usa un modelo más grande",
            "No necesita instrucciones"
          ],
          "en": [
            "It decides which tools to use and in what order, in a loop",
            "It answers faster",
            "It uses a bigger model",
            "It needs no instructions"
          ]
        },
        {
          "es": [
            "Herramientas, recursos y prompts",
            "Modelos, GPUs y datos de entrenamiento",
            "Usuarios, contraseñas y pagos",
            "Imágenes, audio y video"
          ],
          "en": [
            "Tools, resources and prompts",
            "Models, GPUs and training data",
            "Users, passwords and payments",
            "Images, audio and video"
          ]
        },
        {
          "es": [
            "Tokens de entrada y salida multiplicados por su precio",
            "Número de usuarios por mes",
            "Horas de uso del servidor",
            "Tamaño del modelo en gigabytes"
          ],
          "en": [
            "Input and output tokens times their price",
            "Users per month",
            "Server hours used",
            "Model size in gigabytes"
          ]
        }
      ]
    }
  }
};
