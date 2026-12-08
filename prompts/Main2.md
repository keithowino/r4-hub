Personally, i don't own a phone and there is no one near me wit one, so i'll set aside test A. Test B on the private browser also didn't work.

Test C and D:

````text
C:\Windows\System32>nslookup preemie-three.vercel.app
Server:  UnKnown
Address:  {{secret}}

Non-authoritative answer:
Name:    preemie-three.vercel.app
Address:  {{secret}}


C:\Windows\System32>curl.exe -Iv https://preemie-three.vercel.app/
* Host preemie-three.vercel.app:443 was resolved.
* IPv6: (none)
* IPv4: ...
*   Trying {{secret}}
* schannel: disabled automatic use of client certificate
* ALPN: curl offers http/1.1
* Recv failure: Connection was reset
* schannel: failed to receive handshake, SSL/TLS connection failed
* closing connection #0
curl: (35) Recv failure: Connection was reset

C:\Windows\System32>
```

```text
C:\Windows\System32>ipconfig /flushdns

Windows IP Configuration

Successfully flushed the DNS Resolver Cache.

C:\Windows\System32>
```