class Persona {
  private readonly dni: string;
  nombre: string;
  private _edad: number;
  private _email: string;

  constructor(dni: string, nombre: string, edad: number, email: string) {
    this.dni = dni;
    this.nombre = nombre;
    this._edad = edad;
    this._email = email;
  }

  get edad(): number {
    return this._edad;
  }

  set edad(valor: number) {
    if (valor < 0 || valor > 120) {
      throw new Error("edad invalida");
    }
    this._edad = valor;
  }

  get email(): string {
    return this._email;
  }

  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new Error("email invalido");
    }
    this._email = valor;
  }

  get esMayorDeEdad(): boolean {
    return this._edad >= 18;
  }

  get datosPublicos(): string {
    return `${this.nombre} — mayor de edad: ${this.esMayorDeEdad}`;
  }
}

const persona = new Persona("1234", "martina", 25, "martina@mail.com");
console.log(persona.datosPublicos);
console.log(persona.esMayorDeEdad);

persona.edad = 30;
console.log(persona.edad);

try {
  persona.edad = 200;
} catch (e) {
  console.log((e as Error).message);
}

try {
  persona.email = "sin-arroba";
} catch (e) {
  console.log((e as Error).message);
}
