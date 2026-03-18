import { Injectable } from '@nestjs/common';
import { paginator, PaginatorTypes, searchPaginator } from '@nodeteam/nestjs-prisma-pagination';

@Injectable()
export class PaginatorService {
    private paginatorInstance = paginator({perPage: 10})
    private searchPaginatorInstance = searchPaginator({perPage: 10})
    setPaginator(newPaginator: PaginatorTypes.PaginateFunction){
        this.paginatorInstance = newPaginator;
    }
    setSearchPaginator(newPaginator: PaginatorTypes.SearchPaginateFunction){
        this.searchPaginatorInstance = newPaginator;
    }
    getPaginator(){
        return this.paginatorInstance;
    }
    getSearchPaginator(){
        return this.searchPaginatorInstance;
    }
}
