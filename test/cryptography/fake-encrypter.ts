// Stubs de Criptografia

import { Encrypter } from '@/domain/identity/application/cryptography/encrypter'

export class FakerEncrypter implements Encrypter {
	async encrypt(payload: Record<string, unknown>): Promise<string> {
		return JSON.stringify(payload)
	}

}