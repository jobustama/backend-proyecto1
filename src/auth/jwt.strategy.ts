import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false, // ❌ no se aceptan tokens vencidos
      secretOrKey: configService.get<string>('JWT_SECRET') || 'clave-super-secreta',

    });
  }

  async validate(payload: any) {
    // 🔥 Lo que devuelvas aquí estará disponible en req.user
    // Usamos 'id' en lugar de 'userId' para mantener consistencia
    return {
      id: payload.sub,          // Identificador del usuario
      email: payload.email,     // Correo del usuario
    };
  }
}
