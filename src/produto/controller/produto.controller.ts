import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { Produto } from "../entities/produto.entity";
import { ProdutoService } from "../services/produto.service";





@Controller("/produtos")

export class ProdutoController{

    constructor(
        private readonly produtoService: ProdutoService

    ){}


    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]>{
        return this.produtoService.findAll();
    }


    
      @Get('/:id')
      @HttpCode(HttpStatus.OK)
      findById(@Param('id') id: number) {
        return this.produtoService.findById(id);
      }
    
      @Get('/nome/:nome')
      @HttpCode(HttpStatus.OK)
      findByNome(@Param('nome') nome: string) {
        return this.produtoService.findByNome(nome);
      }
    
      @Post()
      @HttpCode(HttpStatus.CREATED)
      create(@Body() produto: Produto) {
        return this.produtoService.create(produto);
      }
    
      @Put()
      update(@Body() produto: Produto) {
        return this.produtoService.update(produto);
      }
    
      @Delete('/:id')
      delete(@Param('id') id: number) {
        return this.produtoService.delete(id);
      }

    //EXTRA PESQUISA POR PRECO MAIOR E MENOR
    @Get('preco/maior/:preco')
    @HttpCode(HttpStatus.OK)
    findAllByPrecoMaior(@Param('preco', ParseIntPipe) preco: number):Promise<Produto[]>{
        return this.produtoService.FindAllByPrecoMaior(preco);
    }

  
    @Get('preco/menor/:preco')
    @HttpCode(HttpStatus.OK)
    findAllByPrecoMenor(@Param('preco', ParseIntPipe) preco: number):Promise<Produto[]>{
        return this.produtoService.FindAllByPrecoMenor(preco);
    }

    }
