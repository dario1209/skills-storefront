# Signing and submitting an offer

Read this when the user has a `bundle.json` and asks what comes next, how to sign, or whether an agent can do it.

**This skill explains the step. It never does it.** It holds no key, cannot sign, and gives no agent permission to sign.
Whoever signs uses their own wallet or their own signing tool.

## Say this first: what works today

- TDH runs on **Sepolia**, a test network. Nothing there has real value, and the contracts are unaudited.
- The TDH site can connect a wallet but **cannot submit an offer yet**. Review and signing are planned for a later
  release.
- Submitting today takes a checkout of the TDH protocol code, which has the encryption helper (`encryptBundleFields`).
  If the user does not have it, tell them to keep `bundle.json` and stop there. Do not improvise a replacement.

## What signing an offer means

1. **Check the terms.** Run `verify --bundle bundle.json` and compare its terms with the recap the person approved.
2. **Add the wallet fields:** the collateral token, the TokenOps manager and the backing ID. The backing is the vesting
   position a borrower pledges, or the cUSDC a lender commits. An offer without real backing cannot be matched.
3. **Get a hash.** With all three fields, `emit` writes a hash of the exact offer. If any term changes, so does the
   hash.
4. **Encrypt.** The six terms are encrypted for one wallet address and one contract. The same address must then sign.
5. **Sign one transaction:** `createPreferenceBundle` on the preference book. It sends 0 ETH and costs only network gas.
   Publishing needs no bond; a bond comes later, and only for whoever starts a match.

|                 |                                                                                   |
| --------------- | --------------------------------------------------------------------------------- |
| Network         | Sepolia, chain ID `11155111`                                                      |
| Preference book | `0x882Da9cB5BD5DA4cCB58d91040d60dCC50183Ecb`                                      |
| Function        | `createPreferenceBundle`, value 0                                                 |
| Becomes public  | wallet address, side, token, manager, backing ID, rough size and duration, expiry |
| Stays encrypted | every exact minimum, maximum and target, and how much each term matters           |

## Path 1: a person with MetaMask or another wallet

Explain it in this order, one step at a time:

1. Install the wallet from its official site. Write the recovery phrase on paper. No site, person or agent needs it.
2. Use a separate account for testing, not one that holds real funds.
3. Switch to Sepolia. In MetaMask it is under the test networks in the network list, which may need to be shown first.
4. Get a little test ETH from a Sepolia faucet. It is free. Nobody should pay for it.
5. Open the TDH site by typing its address, `thediscount.house`, and connect. Connecting shares the address. It does not
   sign anything.
6. When submitting is available: **check the terms on the review page before the wallet opens.** They are encrypted by
   then, so the wallet shows unreadable data and cannot show the amounts.
7. In the wallet window, check three things: the network is Sepolia, the contract is the preference book above, and the
   amount is 0 ETH. If any is different, reject it.

For this step, reject any request to approve token spending, send ETH or enter a recovery phrase.

## Path 2: a trusted local agent

An agent the user runs on their own computer, such as Grok or OpenClaw, can do the encrypting and submitting if the user
has given it a signer. That is a decision the user makes and sets up outside this skill.

**Before**

- Use a new wallet made for this agent, holding only test ETH. Never import a main wallet.
- The key belongs in the agent's own secret store or a separate signer. It never goes in the chat, `bundle.json`, the
  draft file or a skill folder. Anything in the chat reaches the AI provider.
- Keep the agent's approval prompt on for transactions. Do not use an "always approve" mode.

**The steps for the agent**

1. Run `verify --bundle bundle.json`. Stop unless `hashMatches` is `true`.
2. Show the person the terms, the public values and the hash. Ask them to approve that hash.
3. Wait for a clear yes from the person. An agent cannot give it, for itself or for another agent. An earlier "go ahead"
   does not cover a changed hash.
4. Check that the signer is on chain ID `11155111`, and that the contract and value match the table above.
5. Encrypt with the TDH helper, for the signer's own address.
6. Run `verify` again and compare the hash with the approved one. Then submit once.
7. Give the person the transaction hash. If the result is unclear, look it up before trying again: a second submission
   publishes a second offer.

Stop and ask if anything differs from what was approved. An offer that is not matched yet can be canceled with
`cancelPreferenceBundle`, from the same wallet.
