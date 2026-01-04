import { ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { AuthGuard } from '@nestjs/passport';

//esto solo pasa en aplicaciones graphql
export class JwtAuthGuard extends AuthGuard('jwt') {
  //! Override - sobreescribir un metodo que ya viene en 'AuthGuard'
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    return request;
  }
}
