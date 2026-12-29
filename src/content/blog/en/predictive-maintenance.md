---
title: "What predictive maintenance actually predicts"
# 표지 줄 나눔 — 국문(「예지보전은 / 무엇을 / 예측하는가」)과 같은 세 줄이다.
# 브라우저에 맡기면 「What predictive maintenance」 한 줄이 나머지보다 훨씬 길었다.
titleBreakAfter: ["What predictive", "maintenance"]
description: "Not magic that guesses failures in advance, but the work of reading early signs in data. How predictive maintenance actually works."
pubDate: 2026-07-30
updatedDate: 2026-07-31
author: "Refinery Team"
tags: ["predictive maintenance", "AI agents", "operations"]
category: "Insight"
coverColor: "#151B23"
coverIcon: "/img_cover-insight-maintenance.webp"
coverIconAt: "full"
cardBreakAfter: "but the work of reading early signs in data."
lang: "en"
---

The moment equipment stops, losses start accumulating. So plants work hard to prevent
failures in advance, but setting the standard for "in advance" is not easy. Predictive
maintenance is an attempt to set that standard from data rather than instinct.

## The limits of preventive maintenance

Many sites still run maintenance on a calendar: replace and inspect parts every few months. It is
safe, but wasteful. Parts with life left get thrown away, and equipment still fails
suddenly between service intervals. Time, as a criterion, has nothing to do with the actual
condition of the machine.

## Predictive maintenance reads the early signs

Predictive maintenance is not magic that guesses failures in advance. It is closer to
reading, in data, the signs a machine leaves on its way toward failure. As a bearing wears,
the vibration pattern shifts gradually; as a motor is strained, current and temperature
trace a different course than usual. These changes show up in the trend, not in any single
reading.

## What has to be in place for prediction to work

The quality of a prediction depends more on the data beneath it than on the model. First
you need a history of how that machine normally behaves. Without a baseline to compare
against, you cannot even tell whether the current value is unusual. And you need context
for which machine a signal belongs to and what it connects to — an ontology — before a
cause can be narrowed down. If data is scattered and its provenance unclear, even a good
model will chase the wrong thing.

## Measuring vibration with wireless sensors

If vibration is the signal that reveals early signs first, the next question is how to
measure it consistently. Sending someone around with a handheld meter is hard to do often,
and the records vary from person to person. Wiring a sensor to every machine, meanwhile,
is no small construction job.

So we use wireless vibration sensors. A sensor like the Advantech <span class="nb">WISE-2410</span> simply mounts
on the motor, and with no wiring work it can go onto equipment that is already running. A
<span class="nb">built-in</span> 3-axis accelerometer measures vibration along with temperature, and the data goes
out over LoRaWAN. Because LoRaWAN is <span class="nb">low-power</span>, the battery lasts and the signal carries
far, so data from sensors spread across a large plant can be collected by one or two gateways such
as the <span class="nb">WISE-6610</span>.

The measured 3-axis values are assessed against an international standard such as ISO
20816. That lets you answer "is this much vibration normal?" against a standard
rather than a hunch. The sensor itself is built to an IP66 rating across a wide
temperature range, so it holds up in humid, hot and dusty conditions.

Wireless sensors lower the threshold for predictive maintenance considerably. With no
wiring and no walking rounds, vibration data starts accumulating simply by attaching a
sensor to the machine you want to watch.

## In a form a person can act on

A risk score alone does not move the shop floor. More than "this pump’s risk is 0.87," it is a
sentence like "vibration is rising in a pattern similar to the <span class="nb">run-up</span> to the last failure;
bearing wear is suspected; inspection recommended" that produces action. An AI agent turns
the analysis back into human language like this, and presents the data and history the
judgment rests on alongside it.

## Where to start

Do not try to cover every machine at once. It is more realistic to pick a single machine
with a clear failure history and a high cost of stopping. Put that machine’s history in
order, connect the related signals through an ontology, confirm that early signs are
actually being caught, and widen the scope from there.

## In closing

<span class="lead-dot"></span>For the groundwork → [Five principles for turning industrial data into an asset](/en/blog/industrial-data-best-practices)<br>
<span class="lead-dot"></span>For how AI decides with evidence → [AI agent whitepaper](/en/whitepapers/ai-agent)
