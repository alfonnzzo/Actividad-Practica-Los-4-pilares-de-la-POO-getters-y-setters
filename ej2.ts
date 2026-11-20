class CuentaBancaria {
        titular: string;
    private saldo: number;

    constructor(titular: string, saldoInicial: number) {
    this.titular = titular; 
    this.saldo = saldoInicial;
    }

    consultarSaldo(): number {
        return this.saldo;
    }

    private historial: string[] = [];

    depositar (monto: number): void {
        if (monto <=0) {
            console.log('monto invalido');
            return;
        }
        this.saldo += monto;
        this.historial.push(`deposito: +${monto}`);
    }

    obtenerHistorial(): string[] {
        return [...this.historial];
    }

    retirar(monto: number): void {
    if (monto <= 0 || monto > this.saldo) {
        console.log('Monto invalido');
        return;
    }
    this.saldo -= monto;
    this.historial.push(`retiro: -${monto}`);
}
}
