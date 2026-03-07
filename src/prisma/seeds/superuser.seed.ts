import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { PrismaService } from '../prisma.service';
import * as argon2 from 'argon2';

async function main() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const prisma = app.get(PrismaService);
    const email = process.env.SUPER_EMAIL;
    const existing = await prisma.user.findFirst({ 
        where: { 
            email, 
            role: 'SUPER',
            isDeleted: false 
        } 
    });

    if (!existing) {
        const hashed = await argon2.hash(process.env.SUPER_PASSWORD);

        await prisma.user.create({
            data: {
                email,
                senha: hashed,
                nome: 'Administrador',
                role: 'SUPER',
                matricula: '000000'
            }
        });
        console.log('✅ SuperUser criado automaticamente!');
    } else {
        console.log('ℹ️ SuperUser já existe, nenhum novo usuário criado.');
    }

    await app.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
