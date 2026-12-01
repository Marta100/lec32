import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SingUpDto } from './DTO/sign-up.dto';
import { SignInDto } from './DTO/sign-in.dto';
import { AuthGuard } from '././guards/auth.guard';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("/sign-up")
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  singUp(@Body() body:SingUpDto){
    
    return this.authService.signUp(body)
  }

  @Post("/sign-in")
  @ApiOperation({ summary: 'Sign in and receive a JWT token' })
  @ApiResponse({ status: 201, description: 'JWT access token' })
  signIn(@Body() body:SignInDto){
    return this.authService.signIn(body)
  }

  @UseGuards(AuthGuard)
  @Get("/current-user")
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get the authenticated user' })
  currentUser(@Req() request){
    const userId = request.userId
    return this.authService.currnetUser(userId)
  }
}