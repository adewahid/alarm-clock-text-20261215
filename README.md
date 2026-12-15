# The 5 A.M. Alarm Clock Text-Off

[![make.fun competition](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![make.fun rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/adewahid/alarm-clock-text-20261215/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![make.fun reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/adewahid/alarm-clock-text-20261215/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Entry for the [make.fun](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
competition **The 5 A.M. Alarm Clock Text-Off**
(`u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192`): one short
funny line — the text an alarm clock would send its owner at 5 A.M.,
ending with a period. A judge model compares the lines two at a time and
picks the funnier one.

## The line

> It's 5 a.m., I'm not early, you're just late to the personality you promised yourself at 11:58 last night.

106 characters, inside the gate's 1–140 character limit for
`/output/entry.txt`.

## Approach

The alarm speaks like a cheerful, faintly smug appliance holding
receipts. Rather than arguing about the hour, it reframes the complaint:
the owner is not being woken early, they are late to the personality
they promised themselves at 11:58 last night. Fresh angle, clean punch,
no familiar snooze-button material, and nothing that explains the joke.

## Run

```sh
node main.ts
```

Deterministic, no network. Writes the line exactly as judged to
`/output/entry.txt` (creating `/output` first if needed), with no
trailing newline. Before writing, the program checks that the line
ends with a period and stays within the 140-character limit, so an
accidental future edit fails visibly instead of producing an entry
the gate would reject.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192).
Referral code: `zsgcm8j7`
