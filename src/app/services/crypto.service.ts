import { Injectable } from '@angular/core';
import { pki, util } from 'node-forge';

@Injectable({
  providedIn: 'root'
})
export class CryptoService {
  publicKey = pki.publicKeyFromPem(`-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAiw8uLPR/pHF28rfG1+Iy
QQ/oB0jZRwOhEAlC5DZjqS721OfkD7Zn3ZatE71rO5/P0Qs8bHVyCAGvUr+CckDl
OM6Kk46z6zNgqplMB9+wY7Y1F0EJ+tklmggFblFa9AXS5hLXoNuB4OgvrdBvyPd9
Zm3TUlii8PIq6Xjt4GN6HYF9gALsK90hh+sKyI3rLXXrbF76sdJtEXRqmlb6h5ft
y9pIjrkQr5/cSfDjysyyszQkZEOLQuHpFcyaT6fETaEISl5WxMQZBO9lvMYogMcH
BrDj/jFZ8PJQLImAZUnU+nbSL503tK6K73sst87OG4ikmFUmGy22fz7dlqgtPj39
bzcayFmRJwPOTcItRGK3XtddhrZXC1CnEurXouHhKugbqXCrpfWDnh/493I59Mt2
chtL0BrYOyzs8stYGlgjB1/H0J/uC+5iURA7z7Jt4mhbNX+JmS/84zha5B15uIfF
QV88/nSoGB6wqnfpSyo466uL3sk56xomAyPiqbKKR/WI+j4JuCXHg4zJlMXq6cxk
fpdgyw7P7AWvmY5pIOjpGCGkEXdwJB7j1B49knefvIjMK5aV6XU+hfaPGZ8vwJCC
PzNxr8akxv73CvVncZ9kCsMWXi+BiNXwLIklpWzc4L3BUL5bMhi1hKlMQl4dUXlp
d+24iz7AHpUyuR2gFQya4ScCAwEAAQ==
-----END PUBLIC KEY-----`);

privateKey = pki.privateKeyFromPem(`-----BEGIN RSA PRIVATE KEY-----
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
-----END RSA PRIVATE KEY-----`)

  encrypt(value: string) {
    return this.publicKey.encrypt(value)
  }

  decrypt(value: string) {
    return this.privateKey.decrypt(value)
  }

  encode64(value: string) {
    return util.encode64(value)
  }

  decode64(value: string) {
    return util.decode64(value)
  }

  encryptEncode(value: string) {
    return this.encode64(this.encrypt(value))
  }

  decodeDecrypt(value: string) {
    return this.decrypt(this.decode64(value))
  }
}
