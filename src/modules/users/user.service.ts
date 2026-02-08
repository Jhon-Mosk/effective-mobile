import bcrypt from 'bcrypt';
import { signToken } from '../../utils/jwt.js';
import { UserRepository } from './user.repository.js';
import { LoginDto, RegisterDto } from './user.schema.js';

export class UserService {
  private repo = UserRepository;

  async register(dto: RegisterDto) {
    const existing = await this.repo.findByEmail(dto.email);
    if (existing) {
      throw new Error('EMAIL_EXISTS');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.repo.create({
      fullName: dto.fullName,
      birthDate: dto.birthDate,
      email: dto.email,
      passwordHash,
    });

    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.repo.findByEmail(dto.email);

    if (!user) {
      throw new Error('INVALID_CREDENTIALS');
    }

    if (!user.isActive) {
      throw new Error('USER_BLOCKED');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new Error('INVALID_CREDENTIALS');
    }

    const token = signToken({
      userId: user.id,
      role: user.role,
    });

    return {
      accessToken: token,
    };
  }

  async getById(id: string) {
    const user = await this.repo.findById(id);

    if (!user) {
      throw new Error('USER_NOT_FOUND');
    }

    return user;
  }

  async getAll() {
    return this.repo.findAll();
  }

  async blockUser(id: string) {
    const user = await this.repo.blockById(id);

    if (!user) {
      throw new Error('USER_NOT_FOUND');
    }

    return user;
  }
}
