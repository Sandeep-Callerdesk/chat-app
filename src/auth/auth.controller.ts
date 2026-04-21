import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('register')
    register(@Body() body: any) {
        return this.authService.register(body.username, body.password);
    }

    @Post('login')
    async login(@Body() body: any) {
        const user = await this.authService.validateUser(
            body.username,
            body.password,
        );

        console.log(user, 'Login attempt:', body.username, user ? 'Success' : 'Failure');
        
        if (!user) {
            return { message: 'Invalid credentials' };
        }

        return this.authService.login(user);
    }
}