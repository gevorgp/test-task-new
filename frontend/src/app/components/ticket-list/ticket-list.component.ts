import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../ticket.service';
import { Ticket } from '../../ticket.model';
import { TicketCreateModalComponent } from '../modals/ticket-create-modal/ticket-create-modal.component';
import { TicketEditModalComponent } from '../modals/ticket-edit-modal/ticket-edit-modal.component';
import { ConfirmModalComponent } from '../modals/confirm-modal/confirm-modal.component';

@Component({
    selector: 'app-ticket-list',
    standalone: true,
    imports: [
        CommonModule,
        TicketCreateModalComponent,
        TicketEditModalComponent,
        ConfirmModalComponent
    ],
    templateUrl: './ticket-list.component.html',
    styleUrls: ['./ticket-list.component.css']
})
export class TicketListComponent implements OnInit {
    tickets: Ticket[] = [];
    currentPage = 1;
    itemsPerPage = 10;
    totalItems = 0;
    totalPages = 0;
    isLoading = false;

    showCreateModal = false;
    showEditModal = false;
    showDeleteModal = false;
    selectedTicketId: number | null = null;

    constructor(private ticketService: TicketService) { }

    ngOnInit(): void {
        this.loadTickets();
    }

    loadTickets(page: number = 1): void {
        this.isLoading = true;
        this.ticketService.getTickets(page, this.itemsPerPage).subscribe({
            next: (response) => {
                this.tickets = response.data;
                this.currentPage = response.meta.currentPage;
                this.totalItems = response.meta.totalItems;
                this.totalPages = response.meta.totalPages;
                this.isLoading = false;
            },
            error: (err) => {
                console.error(err);
                this.isLoading = false;
            }
        });
    }

    onPageChange(page: number): void {
        if (page >= 1 && page <= this.totalPages) {
            this.loadTickets(page);
        }
    }

    openCreateModal() {
        this.showCreateModal = true;
    }

    closeCreateModal() {
        this.showCreateModal = false;
    }

    onTicketCreated() {
        this.loadTickets(1); // Reload first page on new ticket
    }

    openEditModal(id: number) {
        this.selectedTicketId = id;
        this.showEditModal = true;
    }

    closeEditModal() {
        this.showEditModal = false;
        this.selectedTicketId = null;
    }

    onTicketUpdated() {
        this.loadTickets(this.currentPage); // Reload current page
    }

    openDeleteModal(id: number) {
        this.selectedTicketId = id;
        this.showDeleteModal = true;
    }

    closeDeleteModal() {
        this.showDeleteModal = false;
        this.selectedTicketId = null;
    }

    onDeleteConfirmed() {
        if (this.selectedTicketId) {
            this.ticketService.deleteTicket(this.selectedTicketId).subscribe({
                next: () => {
                    this.closeDeleteModal();
                    this.loadTickets(this.currentPage);
                },
                error: (err) => console.error(err)
            });
        }
    }
}
