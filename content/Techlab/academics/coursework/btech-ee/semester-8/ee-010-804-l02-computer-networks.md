---
title: "EE 010 804 L02 — Computer Networks"
linkTitle: "Computer Networks"
weight: 50
description: "MGU B.Tech EE (2010 Scheme) · Semester 8 · EE 010 804 L02 — Computer Networks (4 credits)."
tags: ["B.Tech EE", "Semester 8", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---

{{< katex >}}

- **Course Code:** `EE 010 804 L02`
- **Semester:** Semester 8
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 101–102)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To provide knowledge in the specific area of computer networking and the Internet.
- To expose students to technological advances in computer communications.

### Module 1 — (12 Hours)

Introduction: Goals and applications of networks - Network Topologies: Broadcast -
Point to point - bus, star, ring, tree - Types of network : LAN, MAN, WAN -OSI
reference model - TCP/IP reference model - Client server computing. Physical layer
- Transmission media: Guided media – wireless. Packet switching – telephone and
cable network in data transfer(basic concepts ) : dial-up connection – DSL- cable TV
data transfer.

### Module 2 — (12 Hours)

Data link layer: Services - Data framing - Error handling – Detection and correction
codes: Parity check, Hamming code, CRC, Checksum -Data link protocols: Stop and
wait protocol, Sliding window protocol( basic concepts only) - data link layer in the
Internet- SL1P/PPP.

### Module 3 — (12 Hours)

Medium access sub layer: Channel allocation - static vs dynamic channel allocation
- CSMA protocol - collision detection - wireless LANs – collision avoidance- IEEE
802 standards - Ethernet - Token bus -Token ring – wireless

### Module 4 — (14 Hours)

Network layer: services - Routing - congestion control - internetworking - Principles
- Gateways - Host - backbone network - Network layer in the Internet - IP protocol -
IP address - Internet control protocols.
Transport layer: Services - Internet Transport protocols - TCP and UDP.

### Module 5 — (10 Hours)

Application layer: Services - Network security - Cryptography - DNS - Name
servers -. Internet services: E-mail - FTP -TELNET - WWW - Network Management
concepts.

## Text Books

1. Computer Networks - Tanenbaum, Pearson Education Asia
2. Data communication and networking – Forouzan, Tata McGraw Hill

## References

1. Data and computer communications - William Stalling, Pearson Education Asia
2. Data Communication, Computer networks - F. Halsall, Addison Wesley and open
systems
3. Computer Networks, A system approach - Peterson & Davie, Harcourt Asia
4. The Internet Book- Douglas E. Comer, Pearson Education Asia
5. Internet Complete Reference - Harley Harn Osborne

## Notes & Resources

---

### Module 1 Notes — Introduction, Reference Models & Physical Layer

#### 1.1 Goals, Classifications, Topologies & Client-Server Computing

A **computer network** interconnects autonomous computing devices to achieve resource sharing (printers, storage, databases), high reliability (replication/failover), scalability, cost reduction, and fast human/machine communication.

- **Network Scales:** **LAN** (Local Area Network, room/building, up to ~2 km, high speed 100 Mbps–10 Gbps), **MAN** (Metropolitan Area Network, city, e.g., IEEE 802.6 / Metro Ethernet / cable TV plant), **WAN** (Wide Area Network, country/continent, interconnected routers over leased fiber/submarine links).
- **Link Classification:** *Broadcast networks* share a single communication channel (every frame carries a destination address). *Point-to-point networks* connect pairs of hosts directly; routing hops are needed for non-adjacent nodes.
- **Client-Server Computing:** Asymmetric request–response architecture where dedicated *servers* wait passively to fulfill requests from *clients* (e.g., HTTP web browsers, DNS queries, SQL databases). Contrast with *peer-to-peer (P2P)* where nodes act as both client and server.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 800 185" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="400" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Fundamental Network Topologies</text><!-- BUS --><text x="100" y="162" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700" font-family="sans-serif">Bus (Shared Tap)</text><line x1="25" y1="88" x2="175" y2="88" stroke="#3b82f6" stroke-width="3.5"/><line x1="50" y1="88" x2="50" y2="62" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="56" r="8" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.5"/><line x1="100" y1="88" x2="100" y2="114" stroke="currentColor" stroke-width="1.5"/><circle cx="100" cy="120" r="8" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.5"/><line x1="150" y1="88" x2="150" y2="62" stroke="currentColor" stroke-width="1.5"/><circle cx="150" cy="56" r="8" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="1.5"/><rect x="19" y="81" width="7" height="14" fill="#ef4444"/><rect x="174" y="81" width="7" height="14" fill="#ef4444"/><text x="100" y="177" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">50Ω Terminators</text><!-- STAR --><text x="300" y="162" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700" font-family="sans-serif">Star (Central Switch)</text><line x1="300" y1="88" x2="300" y2="48" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="88" x2="345" y2="75" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="88" x2="335" y2="122" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="88" x2="265" y2="122" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="88" x2="255" y2="75" stroke="currentColor" stroke-width="1.5"/><rect x="284" y="75" width="32" height="26" rx="4" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="2"/><text x="300" y="92" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700" font-family="sans-serif">SW</text><circle cx="300" cy="48" r="7" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/><circle cx="345" cy="75" r="7" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/><circle cx="335" cy="122" r="7" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/><circle cx="265" cy="122" r="7" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/><circle cx="255" cy="75" r="7" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/><text x="300" y="177" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Easy fault isolation</text><!-- RING --><text x="500" y="162" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700" font-family="sans-serif">Ring (Token Loop)</text><circle cx="500" cy="88" r="42" fill="none" stroke="#f59e0b" stroke-width="2.2"/><circle cx="500" cy="46" r="8" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/><circle cx="542" cy="88" r="8" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/><circle cx="500" cy="130" r="8" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/><circle cx="458" cy="88" r="8" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/><text x="500" y="177" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Unidirectional repeaters</text><!-- TREE --><text x="700" y="162" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700" font-family="sans-serif">Tree (Hierarchical)</text><line x1="700" y1="48" x2="655" y2="88" stroke="currentColor" stroke-width="1.5"/><line x1="700" y1="48" x2="745" y2="88" stroke="currentColor" stroke-width="1.5"/><line x1="655" y1="88" x2="632" y2="128" stroke="currentColor" stroke-width="1.5"/><line x1="655" y1="88" x2="678" y2="128" stroke="currentColor" stroke-width="1.5"/><line x1="745" y1="88" x2="722" y2="128" stroke="currentColor" stroke-width="1.5"/><line x1="745" y1="88" x2="768" y2="128" stroke="currentColor" stroke-width="1.5"/><circle cx="700" cy="48" r="8" fill="rgba(139,92,246,0.25)" stroke="#8b5cf6" stroke-width="1.8"/><circle cx="655" cy="88" r="7" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/><circle cx="745" cy="88" r="7" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/><circle cx="632" cy="128" r="6" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/><circle cx="678" cy="128" r="6" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/><circle cx="722" cy="128" r="6" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/><circle cx="768" cy="128" r="6" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1.5"/><text x="700" y="177" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Root → Branch → Leaf</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.1: Core network topologies—Bus, Star, Ring, and Tree—showing node interconnections and termination/switching points.</figcaption></figure>

#### 1.2 OSI 7-Layer vs. TCP/IP Reference Model

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 310" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">OSI 7-Layer Model vs. TCP/IP 4-Layer Architecture &amp; PDUs</text><text x="175" y="45" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700" font-family="sans-serif">ISO/OSI Reference Model</text><text x="415" y="45" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700" font-family="sans-serif">TCP/IP Model</text><text x="645" y="45" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700" font-family="sans-serif">PDU / Key Protocols</text><!-- OSI Layers --><rect x="60" y="55" width="230" height="30" rx="4" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.4"/><text x="175" y="74" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">7. Application</text><rect x="60" y="88" width="230" height="30" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.4"/><text x="175" y="107" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">6. Presentation</text><rect x="60" y="121" width="230" height="30" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/><text x="175" y="140" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">5. Session</text><rect x="60" y="156" width="230" height="32" rx="4" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.4"/><text x="175" y="176" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">4. Transport</text><rect x="60" y="192" width="230" height="32" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4"/><text x="175" y="212" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">3. Network</text><rect x="60" y="228" width="230" height="32" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.4"/><text x="175" y="248" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">2. Data Link</text><rect x="60" y="264" width="230" height="32" rx="4" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.4"/><text x="175" y="284" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">1. Physical</text><!-- TCP/IP Layers --><rect x="310" y="55" width="210" height="96" rx="5" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.8"/><text x="415" y="100" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700" font-family="sans-serif">Application Layer</text><text x="415" y="117" text-anchor="middle" fill="currentColor" font-size="10" font-family="sans-serif">(Apps + Encoding + Session)</text><rect x="310" y="156" width="210" height="32" rx="5" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.8"/><text x="415" y="176" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700" font-family="sans-serif">Transport Layer</text><rect x="310" y="192" width="210" height="32" rx="5" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/><text x="415" y="212" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700" font-family="sans-serif">Internet Layer</text><rect x="310" y="228" width="210" height="68" rx="5" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/><text x="415" y="258" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700" font-family="sans-serif">Network Access (Link)</text><text x="415" y="274" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Host-to-Network Interface</text><!-- PDUs --><rect x="540" y="55" width="215" height="96" rx="5" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/><text x="647" y="96" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">Data / Message</text><text x="647" y="114" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">HTTP, DNS, SMTP, FTP, TELNET</text><rect x="540" y="156" width="215" height="32" rx="5" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/><text x="647" y="176" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="sans-serif"><tspan font-weight="700">Segment/Datagram:</tspan> TCP, UDP</text><rect x="540" y="192" width="215" height="32" rx="5" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/><text x="647" y="212" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="sans-serif"><tspan font-weight="700">Packet:</tspan> IPv4, IPv6, ICMP, ARP</text><rect x="540" y="228" width="215" height="32" rx="5" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/><text x="647" y="248" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="sans-serif"><tspan font-weight="700">Frame:</tspan> Ethernet, 802.11, PPP</text><rect x="540" y="264" width="215" height="32" rx="5" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/><text x="647" y="284" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="sans-serif"><tspan font-weight="700">Bits:</tspan> Twisted Pair, Coax, Fiber</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 1.2: Side-by-side mapping between the ISO/OSI 7-layer model, the TCP/IP 4-layer stack, Protocol Data Units (PDUs), and representative protocols.</figcaption></figure>

#### 1.3 Physical Layer: Transmission Media, Switching & Access Networks

- **Guided Media:**
  - *Twisted Pair (UTP/STP):* Cat 5e/6/6a copper pairs; twisting cancels differential EMI.
  - *Coaxial Cable:* Shielded central conductor (75 Ω broadband, 50 Ω legacy baseband); better noise immunity than UTP.
  - *Optical Fiber:* Single-mode (SMF, 9 µm core, long haul, low dispersion) and multimode (MMF, 50/62.5 µm core, LED/VCSEL LAN backbones); immune to EMI, huge bandwidth.
- **Wireless Media:** Radio (Wi-Fi, cellular), Microwave (line-of-sight terrestrial/satellite), Infrared (short-range indoor).
- **Fundamental Channel Capacity Laws:**
  - **Nyquist (noiseless):** \(C = 2 B \log_2 M\;\text{bps}\)
  - **Shannon (noisy AWGN):** \(C = B \log_2(1 + \text{SNR})\;\text{bps}\), where \(\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}\).
- **Switching Paradigms:** *Circuit switching* reserves a dedicated physical/time-slot path for the call duration (setup delay, constant rate). *Packet switching* (datagram or virtual circuit) breaks messages into bounded packets multiplexed statistically across shared links (store-and-forward delay at each router).
- **Telephone & Cable Data Access:**
  - *Dial-up:* Uses voice-band modem over PSTN (0.3–3.4 kHz, max 56 kbps).
  - *DSL (ADSL):* Frequency-division multiplexes voice (0–4 kHz), upstream (~25–138 kHz), and downstream (~138 kHz–1.1 MHz) over existing twisted pair.
  - *Cable TV (HFC/DOCSIS):* Shared coaxial neighborhood tree terminating at an optical fiber node; splits TV channels and high-speed downstream/upstream data channels.

#### Worked Example 1.1 — Shannon Capacity & Packet-Switching Delay
**Given:** (a) A telephone channel has bandwidth \(B = 3\,\text{kHz}\) and \(\text{SNR} = 30\,\text{dB}\). Find the maximum theoretical bit rate. (b) An \(8\,\text{Mbit}\) file is sent over a 4-hop network (\(R = 2\,\text{Mbps}\) per link, propagation delay \(d = 5\,\text{ms}\)/hop) using \(10{,}000\)-bit packets. Compare total end-to-end delay with circuit switching having a \(100\,\text{ms}\) setup time.

**Step-by-step calculation:**
1. **Shannon capacity:** \(\text{SNR} = 10^{30/10} = 1000\).
   $$C = 3000 \log_2(1 + 1000) = 3000 \times 9.9672 = 29{,}902\,\text{bps} \approx 29.9\,\text{kbps}$$
2. **Circuit switching:**
   $$T_{\text{circuit}} = T_{\text{setup}} + \frac{L_{\text{file}}}{R} + 4d = 0.100 + \frac{8}{2} + 4(0.005) = 4.120\,\text{s}$$
3. **Packet switching (pipelined, ignoring headers):** \(N_p = \frac{8 \times 10^6}{10{,}000} = 800\) packets; per-packet transmission time \(t_{tx} = \frac{10{,}000}{2 \times 10^6} = 5\,\text{ms}\).
   $$T_{\text{packet}} = N_p\, t_{tx} + (H - 1)\, t_{tx} + H\, d = 800(0.005) + 3(0.005) + 4(0.005) = 4.000 + 0.015 + 0.020 = 4.035\,\text{s}$$

**Answer:** (a) \(29.9\,\text{kbps}\); (b) Packet switching takes \(4.035\,\text{s}\) vs. \(4.120\,\text{s}\) for circuit switching.

---

### Module 2 Notes — Data Link Layer

#### 2.1 Framing & Error Control Codes

The Data Link Layer turns the raw physical bit stream into reliable node-to-node **frames**.
- **Framing Methods:** (1) *Character count* (fragile if count corrupts), (2) *Byte stuffing* (`FLAG`/`ESC` bytes, used in PPP), (3) *Bit stuffing* (`01111110` flag, insert `0` after five consecutive `1`s, used in HDLC), (4) *Physical-layer coding violations* (e.g., invalid Manchester transitions).
- **Error Detection & Correction:**
  - *Single Parity Bit:* Detects any odd number of bit errors; Hamming distance \(d_{\min} = 2\).
  - *Hamming Code:* Places parity bits at powers of two \((1, 2, 4, 8, \dots)\); requires \(2^r \ge m + r + 1\) for \(m\) data bits and \(r\) parity bits. Provides \(d_{\min} = 3\) (detects 2-bit errors, corrects 1-bit errors via the binary **syndrome**).
  - *CRC (Cyclic Redundancy Check):* Appends \(k\) zero bits to data polynomial \(M(x)\), divides modulo-2 (XOR) by generator polynomial \(G(x)\) of degree \(k\), and transmits \(M(x)x^k \oplus R(x)\). Detects all single/double/odd errors and all bursts \(\le k\) bits.
  - *Internet Checksum:* One's-complement sum of 16-bit words; transmitter sends bitwise complement of the sum.

#### 2.2 Flow & Error Control: Stop-and-Wait, Sliding Window, SLIP & PPP

Let \(T_t = L/R\) be frame transmission time, \(T_p = d/v\) be propagation delay, and \(a = T_p / T_t\):
- **Stop-and-Wait ARQ:** Only 1 frame in flight. Link utilization (ignoring ACK tx time & errors):
  $$U_{\text{S\&W}} = \frac{T_t}{T_t + 2T_p} = \frac{1}{1 + 2a}$$
- **Sliding Window ARQ** (window size \(W\)):
  $$U_{\text{SW}} = \min\!\left(1,\; \frac{W}{1 + 2a}\right)$$
  - *Go-Back-N (GBN):* Receiver has window \(1\); discards out-of-order frames; sender retransmits from the missing frame onward. Max window \(W \le 2^k - 1\) for \(k\)-bit sequence numbers.
  - *Selective Repeat (SR):* Receiver buffers out-of-order frames; only damaged frames are retransmitted. Max window \(W \le 2^{k-1}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l02s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/></marker><marker id="l02a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/></marker><marker id="l02e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/></marker></defs><text x="380" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">Sliding Window Protocol: Go-Back-N ARQ (Window W = 4)</text><!-- Timelines --><text x="150" y="46" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700" font-family="sans-serif">Sender</text><text x="430" y="46" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700" font-family="sans-serif">Receiver</text><line x1="150" y1="54" x2="150" y2="250" stroke="currentColor" stroke-width="2"/><line x1="430" y1="54" x2="430" y2="250" stroke="currentColor" stroke-width="2"/><!-- F0 --><line x1="150" y1="68" x2="426" y2="96" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#l02s)"/><text x="275" y="75" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="600" font-family="sans-serif">Frame 0</text><!-- ACK0 --><line x1="430" y1="98" x2="154" y2="126" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#l02a)"/><text x="320" y="121" text-anchor="middle" fill="#10b981" font-size="9.5" font-family="sans-serif">ACK 0 (expect 1)</text><!-- F1 Lost --><line x1="150" y1="92" x2="310" y2="108" stroke="#ef4444" stroke-width="1.8" marker-end="url(#l02e)"/><text x="225" y="96" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600" font-family="sans-serif">Frame 1 (LOST)</text><text x="322" y="112" fill="#ef4444" font-size="14" font-weight="bold" font-family="sans-serif">✕</text><!-- F2, F3 discarded --><line x1="150" y1="116" x2="426" y2="144" stroke="#3b82f6" stroke-width="1.5" opacity="0.65" marker-end="url(#l02s)"/><text x="498" y="147" fill="#ef4444" font-size="9.5" font-family="sans-serif">Discard F2 (out-of-order)</text><line x1="150" y1="140" x2="426" y2="168" stroke="#3b82f6" stroke-width="1.5" opacity="0.65" marker-end="url(#l02s)"/><text x="498" y="171" fill="#ef4444" font-size="9.5" font-family="sans-serif">Discard F3 (out-of-order)</text><!-- Timeout --><rect x="44" y="168" width="96" height="24" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.4"/><text x="92" y="184" text-anchor="middle" fill="#ef4444" font-size="9.5" font-weight="700" font-family="sans-serif">Timeout (F1)</text><!-- Retransmit F1, F2, F3 --><line x1="150" y1="184" x2="426" y2="212" stroke="#f59e0b" stroke-width="2" marker-end="url(#l02s)"/><text x="275" y="191" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="600" font-family="sans-serif">Retransmit F1</text><line x1="150" y1="206" x2="426" y2="234" stroke="#f59e0b" stroke-width="2" marker-end="url(#l02s)"/><text x="275" y="213" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="600" font-family="sans-serif">Retransmit F2</text><line x1="150" y1="228" x2="426" y2="248" stroke="#f59e0b" stroke-width="2" marker-end="url(#l02s)"/><text x="275" y="242" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-weight="600" font-family="sans-serif">Retransmit F3</text><!-- Key note box --><rect x="505" y="65" width="235" height="62" rx="6" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-width="1"/><text x="518" y="84" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Stop-and-Wait: U = 1 / (1 + 2a)</text><text x="518" y="100" fill="currentColor" font-size="10" font-weight="700" font-family="sans-serif">Sliding Window: U = min(1, W/(1+2a))</text><text x="518" y="116" fill="currentColor" font-size="9.5" font-family="sans-serif">GBN: W ≤ 2ᵏ − 1 | SR: W ≤ 2ᵏ⁻¹</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 2.1: Go-Back-N ARQ timeline illustrating loss of Frame 1, receiver discard of out-of-order frames F2–F3, timeout, and retransmission of F1–F3.</figcaption></figure>

- **SLIP (Serial Line IP):** Minimalist framing using `END (0xC0)` and `ESC (0xDB)` bytes; no error detection, no authentication, no multi-protocol support (obsolete).
- **PPP (Point-to-Point Protocol):** Standard serial/dial-up/PPPoE framing using HDLC-like `0x7E` flag, CRC error checking, **LCP** (Link Control Protocol for setup/testing/auth via PAP/CHAP), and **NCP** (Network Control Protocol for assigning IP addresses).

#### Worked Example 2.1 — Hamming (7,4) Code & CRC Remainder
**Given:** (a) Encode data nibble `1011` using even-parity Hamming `(7,4)` code; then decode if bit position 5 flips. (b) Compute the CRC remainder for data `1101011011` using generator `10011`.

**Step-by-step calculation:**
1. **Hamming `(7,4)`:** Positions `1(p₁), 2(p₂), 3(d₁=1), 4(p₄), 5(d₂=0), 6(d₃=1), 7(d₄=1)`.
   - \(p_1 = d_1 \oplus d_2 \oplus d_4 = 1 \oplus 0 \oplus 1 = 0\)
   - \(p_2 = d_1 \oplus d_3 \oplus d_4 = 1 \oplus 1 \oplus 1 = 1\)
   - \(p_4 = d_2 \oplus d_3 \oplus d_4 = 0 \oplus 1 \oplus 1 = 0\)
   - Codeword: **`0110011`**.
   - If bit 5 flips, received = `0110111`:
     - \(s_1 = b_1 \oplus b_3 \oplus b_5 \oplus b_7 = 0 \oplus 1 \oplus 1 \oplus 1 = 1\)
     - \(s_2 = b_2 \oplus b_3 \oplus b_6 \oplus b_7 = 1 \oplus 1 \oplus 1 \oplus 1 = 0\)
     - \(s_4 = b_4 \oplus b_5 \oplus b_6 \oplus b_7 = 0 \oplus 1 \oplus 1 \oplus 1 = 1\)
     - Syndrome \((s_4 s_2 s_1)_2 = (101)_2 = 5\) → Flip bit 5 back to recover `0110011` (`1011`).
2. **CRC:** Generator `10011` has degree \(k = 4\). Append `0000` → `11010110110000` and divide mod-2 (XOR).
   - Step-by-step XOR yields remainder **`1110`**.
   - Transmitted frame: **`11010110111110`** (dividing by `10011` leaves remainder `0000`).

**Answer:** (a) Codeword `0110011`, syndrome `101` (bit 5); (b) CRC remainder `1110`, transmitted frame `11010110111110`.

#### Worked Example 2.2 — Stop-and-Wait vs. Sliding Window Utilization
**Given:** A \(1\,\text{Mbps}\) link has one-way propagation delay \(T_p = 20\,\text{ms}\) and frame size \(L = 1000\,\text{bytes}\). Find utilization for Stop-and-Wait, Go-Back-N with \(W = 5\), and the minimum window size for \(100\%\) utilization.

**Step-by-step calculation:**
1. \(T_t = \frac{1000 \times 8}{10^6} = 8\,\text{ms}\).
2. \(a = \frac{T_p}{T_t} = \frac{20}{8} = 2.5 \implies 1 + 2a = 6\).
3. Stop-and-Wait: \(U_{\text{S\&W}} = \frac{1}{6} = 16.67\%\).
4. Sliding Window (\(W = 5\)): \(U_{\text{SW}} = \frac{5}{6} = 83.33\%\).
5. Minimum window for \(100\%\): \(W_{\min} = 1 + 2a = 6\) frames.

**Answer:** \(16.67\%\) (S&W), \(83.33\%\) (GBN, \(W=5\)), \(W_{\min} = 6\) frames.

---

### Module 3 Notes — Medium Access Control (MAC) Sublayer

#### 3.1 Static vs. Dynamic Allocation & Random Access Protocols

- **Static Allocation (FDM/TDM):** Splits bandwidth equally among \(N\) users. Simple but wastes capacity during bursty traffic: average delay increases by a factor of \(N\).
- **Dynamic Allocation:** Stations contend on demand.
  - **Pure ALOHA:** Transmit anytime; vulnerable period \(= 2T_t\); throughput \(S = G e^{-2G}\), max \(S = \frac{1}{2e} \approx 18.4\%\) at \(G = 0.5\).
  - **Slotted ALOHA:** Synchronized slots; vulnerable period \(= T_t\); throughput \(S = G e^{-G}\), max \(S = \frac{1}{e} \approx 36.8\%\) at \(G = 1\).
  - **CSMA (Carrier Sense Multiple Access):** Listen before transmitting (*1-persistent*, *non-persistent*, *p-persistent*).
  - **CSMA/CD (Collision Detection, IEEE 802.3 Ethernet):** Listens *while* transmitting. On collision, sends a 48-bit jam signal and applies **Binary Exponential Backoff (BEB)** choosing random delay \(k \in [0, 2^{\min(n,10)} - 1]\) slot times. To guarantee the sender detects a collision before finishing transmission:
    $$T_t \ge 2 T_p \implies L_{\min} \ge 2 \cdot \frac{d}{v} \cdot R$$
  - **CSMA/CA (Collision Avoidance, IEEE 802.11 Wi-Fi):** Wireless radios cannot easily detect collisions while transmitting (large dynamic range) and face **hidden/exposed terminal problems**. Uses **IFS timers (SIFS, DIFS)**, random backoff, positive ACKs, and optional **RTS/CTS** virtual carrier sensing (NAV).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 230" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">CSMA/CD Collision Detection Condition &amp; IEEE 802.3 Ethernet Frame</text><!-- Top: Collision Space-Time --><text x="390" y="44" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="sans-serif">Worst-Case Collision (t = T<tspan dy="2" font-size="8">p</tspan><tspan dy="-2"> − ε): Detection requires T</tspan><tspan dy="2" font-size="8">tx</tspan><tspan dy="-2"> ≥ 2T</tspan><tspan dy="2" font-size="8">p</tspan></text><line x1="90" y1="68" x2="690" y2="68" stroke="currentColor" stroke-width="2.5"/><circle cx="90" cy="68" r="10" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2"/><text x="90" y="72" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="700" font-family="sans-serif">A</text><circle cx="690" cy="68" r="10" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="2"/><text x="690" y="72" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="700" font-family="sans-serif">B</text><!-- Waves --><path d="M 105 60 Q 380 42 665 60" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="4,2"/><text x="380" y="90" text-anchor="middle" fill="#3b82f6" font-size="10" font-family="sans-serif">A starts at t=0; reaches B at t=T<tspan dy="2" font-size="8">p</tspan></text><path d="M 675 76 Q 400 95 110 76" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4,2"/><text x="380" y="106" text-anchor="middle" fill="#ef4444" font-size="10" font-family="sans-serif">B starts at T<tspan dy="2" font-size="8">p</tspan><tspan dy="-2">−ε; collision returns to A at t ≈ 2T</tspan><tspan dy="2" font-size="8">p</tspan></text><!-- Ethernet Frame Format --><text x="390" y="138" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700" font-family="sans-serif">IEEE 802.3 Ethernet Frame Structure (Min 64 bytes, Max 1518 bytes excl. Preamble)</text><rect x="25" y="152" width="90" height="44" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="1.4"/><text x="70" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Preamble</text><text x="70" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">7 B</text><rect x="115" y="152" width="52" height="44" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="1.4"/><text x="141" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">SFD</text><text x="141" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">1 B</text><rect x="167" y="152" width="100" height="44" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="1.4"/><text x="217" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Dest MAC</text><text x="217" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">6 B</text><rect x="267" y="152" width="100" height="44" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/><text x="317" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Src MAC</text><text x="317" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">6 B</text><rect x="367" y="152" width="76" height="44" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" stroke-width="1.4"/><text x="405" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Len/Type</text><text x="405" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">2 B</text><rect x="443" y="152" width="232" height="44" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.4"/><text x="559" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Payload + Pad (Data)</text><text x="559" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">46 – 1500 B</text><rect x="675" y="152" width="80" height="44" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="1.4"/><text x="715" y="171" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">CRC-32</text><text x="715" y="186" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">4 B</text><text x="461" y="216" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">←────── 64 to 1518 bytes (counted in frame size; 512-bit slot time at 10 Mbps) ──────→</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 3.1: Worst-case collision propagation condition in CSMA/CD and field layout of the IEEE 802.3 Ethernet frame.</figcaption></figure>

#### 3.2 IEEE 802 LAN Standards Comparison

| Standard | Technology | Access Method | Topology | Key Feature |
| :--- | :--- | :--- | :--- | :--- |
| **IEEE 802.3** | Ethernet | CSMA/CD (full-duplex switched today) | Bus / Star | 10 Mbps to 400 Gbps; 64 B min frame |
| **IEEE 802.4** | Token Bus | Explicit token passing (logical ring) | Broadband Bus | Deterministic; legacy factory automation |
| **IEEE 802.5** | Token Ring | Token circulation (priority/reservation) | Physical Ring | Deterministic; IBM legacy LAN |
| **IEEE 802.11** | Wireless LAN (Wi-Fi) | CSMA/CA (+ RTS/CTS) | BSS / ESS (Star-like) | 2.4 / 5 / 6 GHz; OFDM/MIMO |

#### Worked Example 3.1 — CSMA/CD Minimum Frame Size & ALOHA Throughput
**Given:** (a) A CSMA/CD LAN runs at \(R = 10\,\text{Mbps}\) over a \(2.5\,\text{km}\) cable with propagation speed \(v = 2 \times 10^8\,\text{m/s}\). Compute the minimum frame size required for reliable collision detection. (b) Compare Pure ALOHA and Slotted ALOHA throughput at offered load \(G = 0.5\).

**Step-by-step calculation:**
1. One-way propagation delay: \(T_p = \frac{2500}{2 \times 10^8} = 12.5\,\mu\text{s}\).
2. Round-trip collision window: \(2T_p = 25\,\mu\text{s}\).
3. Minimum frame size: \(L_{\min} = 2T_p \times R = 25 \times 10^{-6} \times 10 \times 10^6 = 250\,\text{bits} = 31.25\,\text{bytes}\). *(Standard IEEE 802.3 uses 512 bits / 64 bytes to account for repeater delays and inter-frame allowances.)*
4. ALOHA throughput at \(G = 0.5\):
   - Pure: \(S = 0.5\, e^{-1} = 0.1839\) (**18.39%**).
   - Slotted: \(S = 0.5\, e^{-0.5} = 0.3033\) (**30.33%**).

**Answer:** (a) \(L_{\min} = 250\,\text{bits}\) (31.25 bytes; 64 B in Ethernet standard); (b) Pure ALOHA = \(18.39\%\), Slotted ALOHA = \(30.33\%\).

---

### Module 4 Notes — Network Layer & Transport Layer

#### 4.1 Routing, Congestion Control & Internetworking

- **Network Layer Services:** Logical addressing, packet forwarding (data plane), routing (control plane), fragmentation/reassembly, and congestion management.
- **Routing Algorithms:**
  - *Distance Vector (RIP, Bellman-Ford):* Routers periodically exchange entire distance vectors with direct neighbors. Susceptible to **count-to-infinity** problem (mitigated by split horizon & poisoned reverse).
  - *Link State (OSPF, Dijkstra):* Routers flood Link State Packets (LSPs) to build an identical topology graph, then run **Dijkstra's Shortest Path First** algorithm. Converges fast without count-to-infinity.
- **Congestion Control:** *Open-loop* (preventive: traffic shaping via **Leaky Bucket** & **Token Bucket**) vs. *Closed-loop* (reactive: choke packets, ECN bits, TCP AIMD).
- **Internetworking:** Connecting heterogeneous networks via **Gateways / Routers** linking subscriber LANs/hosts across high-speed **backbone networks** (autonomous systems running BGP).

#### 4.2 IPv4 Protocol, Addressing & Internet Control Protocols

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 780 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="390" y="20" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">IPv4 Header Format (20 Bytes min) &amp; Shortest-Path Routing Topology</text><!-- IPv4 Header Grid (32 bits wide = 440px, x=24..464) --><text x="244" y="42" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600" font-family="sans-serif">0 ←────────────── 32 bits ──────────────→ 31</text><!-- Row 1 --><rect x="24" y="48" width="55" height="32" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3"/><text x="51" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Ver (4)</text><rect x="79" y="48" width="55" height="32" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><text x="106" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">IHL (4)</text><rect x="134" y="48" width="110" height="32" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.3"/><text x="189" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">DSCP / ToS (8)</text><rect x="244" y="48" width="220" height="32" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.3"/><text x="354" y="68" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Total Length (16)</text><!-- Row 2 --><rect x="24" y="80" width="220" height="32" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.3"/><text x="134" y="100" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Identification (16)</text><rect x="244" y="80" width="55" height="32" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.3"/><text x="271" y="100" text-anchor="middle" fill="currentColor" font-size="9" font-family="sans-serif">Flags(3)</text><rect x="299" y="80" width="165" height="32" fill="rgba(239,68,68,0.10)" stroke="#ef4444" stroke-width="1.3"/><text x="381" y="100" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Fragment Offset (13)</text><!-- Row 3 --><rect x="24" y="112" width="110" height="32" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" stroke-width="1.3"/><text x="79" y="132" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">TTL (8)</text><rect x="134" y="112" width="110" height="32" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.3"/><text x="189" y="132" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Protocol (8)</text><rect x="244" y="112" width="220" height="32" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.3"/><text x="354" y="132" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Header Checksum (16)</text><!-- Row 4 & 5 --><rect x="24" y="144" width="440" height="32" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.3"/><text x="244" y="164" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Source IPv4 Address (32 bits)</text><rect x="24" y="176" width="440" height="32" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="1.3"/><text x="244" y="196" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600" font-family="sans-serif">Destination IPv4 Address (32 bits)</text><text x="244" y="226" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="sans-serif">Protocol: 1=ICMP, 6=TCP, 17=UDP | TTL prevents routing loops</text><!-- Right: Routing Graph --><text x="625" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">Dijkstra Shortest Path (A → D)</text><line x1="525" y1="128" x2="615" y2="78" stroke="#10b981" stroke-width="2.6"/><line x1="525" y1="128" x2="615" y2="178" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><line x1="615" y1="78" x2="615" y2="178" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><line x1="615" y1="78" x2="720" y2="128" stroke="#10b981" stroke-width="2.6"/><line x1="615" y1="178" x2="720" y2="128" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><text x="562" y="96" fill="#10b981" font-size="10.5" font-weight="700" font-family="sans-serif">2</text><text x="562" y="165" fill="currentColor" font-size="10" font-family="sans-serif">5</text><text x="626" y="132" fill="currentColor" font-size="10" font-family="sans-serif">1</text><text x="676" y="96" fill="#10b981" font-size="10.5" font-weight="700" font-family="sans-serif">3</text><text x="676" y="165" fill="currentColor" font-size="10" font-family="sans-serif">4</text><circle cx="525" cy="128" r="14" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8"/><text x="525" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">A</text><circle cx="615" cy="78" r="14" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/><text x="615" y="82" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">B</text><circle cx="615" cy="178" r="14" fill="rgba(148,163,184,0.2)" stroke="currentColor" stroke-width="1.5"/><text x="615" y="182" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">C</text><circle cx="720" cy="128" r="14" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/><text x="720" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="sans-serif">D</text><text x="625" y="218" text-anchor="middle" fill="#10b981" font-size="10" font-weight="600" font-family="sans-serif">Optimal: A → B → D (cost = 5)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 4.1: IPv4 datagram header structure (20 bytes without options) alongside a weighted graph illustrating Dijkstra's shortest-path routing (A→B→D).</figcaption></figure>

- **IPv4 Classful Ranges:** Class A (`0.0.0.0–127.255.255.255`, `/8`), Class B (`128–191`, `/16`), Class C (`192–223`, `/24`), Class D (`224–239`, Multicast), Class E (`240–255`, Experimental). Modern Internet uses **CIDR** (Classless Inter-Domain Routing, e.g., `192.168.10.0/26` → \(2^{32-26} - 2 = 62\) usable host addresses).
- **Internet Control Protocols:** **ICMP** (error reporting, `ping` echo request/reply, `traceroute` TTL expiry), **ARP** (maps known IPv4 → unknown 48-bit MAC on LAN), **RARP/DHCP** (assigns IP address from MAC), **IGMP** (multicast group membership).

#### 4.3 Transport Layer: TCP vs. UDP & Connection Management

| Feature | **TCP (Transmission Control Protocol)** | **UDP (User Datagram Protocol)** |
| :--- | :--- | :--- |
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Reliability | Guaranteed, ordered byte stream | Best-effort (may drop/reorder) |
| Header Size | 20 bytes minimum | 8 bytes fixed |
| Flow / Congestion | Sliding Window + AIMD / Slow Start | None |
| Typical Apps | HTTP, HTTPS, FTP, SMTP, SSH/TELNET | DNS, VoIP, Video Streaming, SNMP, DHCP |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><defs><marker id="l02t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/></marker><marker id="l02tr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/></marker><marker id="l02tf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/></marker></defs><text x="370" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600" font-family="sans-serif">TCP 3-Way Handshake Connection Establishment &amp; 4-Way Teardown</text><text x="190" y="45" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700" font-family="sans-serif">Client (Active Open)</text><text x="550" y="45" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700" font-family="sans-serif">Server (Passive Open)</text><line x1="190" y1="53" x2="190" y2="255" stroke="currentColor" stroke-width="2"/><line x1="550" y1="53" x2="550" y2="255" stroke="currentColor" stroke-width="2"/><!-- Phase labels --><text x="82" y="92" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700" font-family="sans-serif">3-Way</text><text x="82" y="106" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700" font-family="sans-serif">Handshake</text><line x1="190" y1="68" x2="546" y2="92" stroke="#3b82f6" stroke-width="1.9" marker-end="url(#l02t)"/><text x="370" y="74" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="600" font-family="sans-serif">1. SYN = 1, seq = x</text><line x1="550" y1="98" x2="194" y2="122" stroke="#10b981" stroke-width="1.9" marker-end="url(#l02tr)"/><text x="370" y="105" text-anchor="middle" fill="#10b981" font-size="10" font-weight="600" font-family="sans-serif">2. SYN = 1, ACK = 1, seq = y, ack = x + 1</text><line x1="190" y1="128" x2="546" y2="152" stroke="#3b82f6" stroke-width="1.9" marker-end="url(#l02t)"/><text x="370" y="135" text-anchor="middle" fill="#3b82f6" font-size="10" font-weight="600" font-family="sans-serif">3. ACK = 1, ack = y + 1 (ESTABLISHED)</text><!-- Data band --><rect x="192" y="158" width="356" height="22" rx="3" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4,2"/><text x="370" y="173" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700" font-family="sans-serif">Full-Duplex Reliable Data Transfer (Seq/ACK + Window)</text><!-- 4-way close --><text x="82" y="216" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700" font-family="sans-serif">4-Way</text><text x="82" y="230" text-anchor="middle" fill="#ef4444" font-size="10.5" font-weight="700" font-family="sans-serif">Teardown</text><line x1="190" y1="190" x2="546" y2="206" stroke="#ef4444" stroke-width="1.7" marker-end="url(#l02tf)"/><text x="370" y="194" text-anchor="middle" fill="#ef4444" font-size="9.5" font-family="sans-serif">FIN = 1, seq = u</text><line x1="550" y1="208" x2="194" y2="222" stroke="#10b981" stroke-width="1.5" marker-end="url(#l02tr)"/><text x="370" y="212" text-anchor="middle" fill="#10b981" font-size="9.5" font-family="sans-serif">ACK = 1, ack = u + 1 (half-close)</text><line x1="550" y1="224" x2="194" y2="238" stroke="#ef4444" stroke-width="1.7" marker-end="url(#l02tf)"/><text x="370" y="229" text-anchor="middle" fill="#ef4444" font-size="9.5" font-family="sans-serif">FIN = 1, seq = v</text><line x1="190" y1="240" x2="546" y2="253" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#l02t)"/><text x="370" y="253" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-family="sans-serif">ACK = 1, ack = v + 1 (TIME_WAIT → CLOSED)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig. 4.2: TCP connection lifecycle: 3-way handshake synchronization, bidirectional sliding-window data transfer, and 4-way graceful FIN/ACK teardown.</figcaption></figure>

#### Worked Example 4.1 — IPv4 CIDR Subnetting
**Given:** An organization is allocated the block `192.168.10.0/24` and must divide it into **4 equal subnets**. Determine the subnet mask, CIDR prefix, network ID, usable host range, and broadcast address of each subnet.

**Step-by-step calculation:**
1. Borrow \(b = \log_2(4) = 2\) host bits → new prefix is `/24 + 2 = /26`.
2. Subnet mask: `255.255.255.192` (since \(128 + 64 = 192\)).
3. Block size per subnet: \(2^{32-26} = 64\) addresses (\(62\) usable hosts per subnet).
4. Subnets:
   - Subnet 1: `192.168.10.0/26` | Hosts: `.1–.62` | Broadcast: `.63`
   - Subnet 2: `192.168.10.64/26` | Hosts: `.65–.126` | Broadcast: `.127`
   - Subnet 3: `192.168.10.128/26` | Hosts: `.129–.190` | Broadcast: `.191`
   - Subnet 4: `192.168.10.192/26` | Hosts: `.193–.254` | Broadcast: `.255`

**Answer:** Prefix `/26` (`255.255.255.192`), 62 usable hosts per subnet across the four `/26` blocks listed above.

---

### Module 5 Notes — Application Layer, Security & Network Management

#### 5.1 Network Security & Cryptography

Information security targets **Confidentiality, Integrity, Availability (CIA)**, and **Authentication/Non-repudiation**.
- **Symmetric-Key Cryptography (AES, DES):** Same shared secret key encrypts and decrypts. Fast for bulk data, but requires secure key distribution (\(n(n-1)/2\) keys for \(n\) users).
- **Asymmetric / Public-Key Cryptography (RSA, Diffie–Hellman):** Public key `(e, n)` encrypts (or verifies signatures); private key `(d, n)` decrypts (or signs).
  - **RSA Algorithm:** Choose distinct primes \(p, q\); compute \(n = pq\) and Euler's totient \(\phi(n) = (p-1)(q-1)\); choose \(e\) coprime to \(\phi(n)\); compute \(d \equiv e^{-1} \pmod{\phi(n)}\).
  - Encryption: \(C \equiv M^e \pmod{n}\) | Decryption: \(M \equiv C^d \pmod{n}\).
- **Digital Signatures & Hash Functions:** SHA-256 produces a fixed digest signed with the sender's private key.

#### 5.2 Core Internet Services & Network Management

- **DNS (Domain Name System, Port 53):** Hierarchical distributed database mapping human-readable FQDNs to IP addresses across *Root → TLD (`.com`, `.in`) → Authoritative Name Servers*, using recursive and iterative queries with local TTL caching.
- **E-mail:** **SMTP** (Port 25/587, push mail from UA→MTA and MTA→MTA); **POP3** (110) / **IMAP** (143) pull mail from mailbox server to user agent; **MIME** encodes non-ASCII attachments.
- **FTP (File Transfer Protocol):** Uses **two separate TCP connections** — Control (Port 21, out-of-band) and Data (Port 20).
- **TELNET (Port 23):** Unencrypted remote terminal emulation (replaced in practice by encrypted **SSH**, Port 22).
- **WWW / HTTP (Port 80 / HTTPS 443):** Stateless request–response protocol transferring HTML/media objects; supports persistent connections and caching.
- **Network Management (SNMP):** Simple Network Management Protocol monitors **FCAPS** (Fault, Configuration, Accounting, Performance, Security). A **Manager** queries **Agents** running on routers/switches over UDP (Ports 161/162) referencing standardized variables stored in a **MIB** (Management Information Base); urgent events trigger asynchronous **Traps**.

#### Worked Example 5.1 — RSA Encryption and Decryption
**Given:** Two primes \(p = 11\), \(q = 17\), public exponent \(e = 7\), and plaintext integer \(M = 88\). Generate the RSA key pair, encrypt \(M\), and verify decryption.

**Step-by-step calculation:**
1. Modulus: \(n = p \times q = 11 \times 17 = 187\).
2. Totient: \(\phi(n) = (11 - 1)(17 - 1) = 10 \times 16 = 160\).
3. Private exponent \(d\) such that \(7d \equiv 1 \pmod{160}\):
   \(7 \times 23 = 161 \equiv 1 \pmod{160} \implies d = 23\).
4. Encryption: \(C = 88^7 \bmod 187\).
   By binary exponentiation mod 187: \(88^2 = 7744 \equiv 77\); \(88^4 \equiv 77^2 = 5929 \equiv 132\);
   \(88^7 = 88^4 \cdot 88^2 \cdot 88 \equiv 132 \times 77 \times 88 \equiv 11 \pmod{187}\).
5. Decryption: \(M = 11^{23} \bmod 187 = 88\).

**Answer:** Public key \((7, 187)\), Private key \((23, 187)\), Ciphertext \(C = 11\), Decrypted \(M = 88\).

---

### Practice Problems (with Final Answers)

1. A \(4\,\text{kHz}\) channel has \(\text{SNR} = 20\,\text{dB}\). Find the Shannon capacity.
   - **Answer:** \(26.63\,\text{kbps}\).
2. A \(2\,\text{Mbps}\) link has \(L = 500\,\text{bytes}\) and propagation delay \(T_p = 10\,\text{ms}\). Find Stop-and-Wait utilization.
   - **Answer:** \(T_t = 2\,\text{ms}, a = 5, U = 1/11 = 9.09\%\).
3. What is the maximum number of usable host addresses in a `/27` IPv4 subnet?
   - **Answer:** \(2^5 - 2 = 30\) hosts.
4. For a \(100\,\text{Mbps}\) CSMA/CD network with \(v = 2 \times 10^8\,\text{m/s}\) and minimum frame size \(64\,\text{bytes}\), what is the maximum theoretical cable length?
   - **Answer:** \(512\,\text{m}\).
5. Using RSA with \(p = 7, q = 13, e = 5\), find private key \(d\) and encrypt \(M = 12\).
   - **Answer:** \(n = 91, \phi = 72, d = 29, C = 12^5 \bmod 91 = 38\).
