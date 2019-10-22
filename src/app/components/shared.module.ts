import { NgModule }       from '@angular/core';
import { CommonModule }   from '@angular/common';
import { FormsModule }    from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { MatInputModule, MatIconModule, MatButtonModule, MatButtonToggleModule, MatTooltipModule, MatFormFieldModule, MatCheckboxModule, MatCardModule, MatGridListModule, MatExpansionModule, MatListModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';

import { SearchComponent } from './search/search.component';
import { BookmarksComponent } from './bookmarks/bookmarks.component';
import { TagsComponent } from './tags/tags.component';
import { ModalHeaderComponent } from '../modal-header/modal-header.component';
import { RightOptionComponent } from './right-option/right-option.component';
//import { ActivateComponent } from '../homepage/activate/activate.component';
import { VideoComponent } from '../lesson/video/video.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FlexLayoutModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatTooltipModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatCheckboxModule,
        MatCardModule,
        MatGridListModule,
        MatListModule,
        MatExpansionModule,
        HttpClientModule,
    ],
    declarations: [
        SearchComponent,
        BookmarksComponent,
        TagsComponent,
        ModalHeaderComponent,
        RightOptionComponent,
        VideoComponent,
        //ActivateComponent,
    ],
    providers: [
    ],
    exports: [
        SearchComponent,
        BookmarksComponent,
        TagsComponent,
        ModalHeaderComponent,
        VideoComponent,
        //ActivateComponent,
    ],
    entryComponents: [
        //ActivateComponent,
    ]
})
export class SharedModule {}
